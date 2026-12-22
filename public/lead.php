<?php
/**
 * Shah Financial - CRM-Agnostic Same-Domain Lead Relay (GoDaddy / cPanel PHP)
 * Keeps all webhook URLs and API secrets OUTSIDE public_html (../crm-config.php).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '', true);
if (!is_array($payload) || empty($payload['event_id'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

// Load config stored OUTSIDE public_html (one directory above public_html)
$configPath = dirname(__DIR__) . '/crm-config.php';
if (!file_exists($configPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Server CRM config missing']);
    exit;
}
$config = require $configPath;

function sf_get_path(array $data, string $path) {
    $parts = explode('.', $path);
    $cur = $data;
    foreach ($parts as $p) {
        if (!is_array($cur) || !array_key_exists($p, $cur)) return '';
        $cur = $cur[$p];
    }
    return is_array($cur) ? json_encode($cur) : (string)$cur;
}

function sf_post_json(string $url, array $body, array $headers = []): array {
    $ch = curl_init($url);
    $hdrs = array_merge(['Content-Type: application/json', 'Accept: application/json'], $headers);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => $hdrs,
        CURLOPT_POSTFIELDS => json_encode($body),
    ]);
    $resp = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    return ['ok' => ($code >= 200 && $code < 300), 'status' => $code, 'error' => $err, 'body' => $resp];
}

$results = [];
$anySuccess = false;

foreach (($config['destinations'] ?? []) as $name => $dest) {
    if (empty($dest['enabled']) || empty($dest['url'])) continue;
    $mapped = [];
    if (!empty($dest['field_map']) && is_array($dest['field_map'])) {
        foreach ($dest['field_map'] as $targetKey => $sourcePath) {
            $mapped[$targetKey] = sf_get_path($payload, $sourcePath);
        }
    } else {
        $mapped = $payload;
    }
    $res = sf_post_json($dest['url'], $mapped, $dest['headers'] ?? []);
    $results[$name] = ['ok' => $res['ok'], 'status' => $res['status']];
    if ($res['ok']) $anySuccess = true;
}

// Optional local fallback log outside public_html so no lead is ever lost
if (!empty($config['fallback_log_path'])) {
    @file_put_contents(
        $config['fallback_log_path'],
        json_encode(['ts' => gmdate('c'), 'event_id' => $payload['event_id'], 'results' => $results, 'payload' => $payload]) . PHP_EOL,
        FILE_APPEND | LOCK_EX
    );
}

http_response_code($anySuccess || empty($results) ? 200 : 502);
echo json_encode([
    'ok' => $anySuccess || empty($results),
    'event_id' => $payload['event_id'],
    'destinations' => $results,
]);
