<?php
/**
 * Place this file ONE LEVEL ABOVE public_html on GoDaddy as: crm-config.php
 * Never upload secrets inside public_html.
 */
return [
    'fallback_log_path' => __DIR__ . '/shahfin-leads.jsonl',
    'destinations' => [
        // 1. Zoho Flow / Zoho CRM Incoming Webhook (recommended for Zoho CRM)
        'zoho_flow' => [
            'enabled' => false,
            'url' => 'https://flow.zoho.in/YOUR_ORG_ID/flow/webhook/incoming?zapikey=YOUR_KEY',
            'headers' => [],
            'field_map' => [
                'Last_Name' => 'contact.name',
                'Mobile' => 'contact.phone',
                'Email' => 'contact.email',
                'City' => 'contact.city_or_country',
                'Lead_Source' => 'attribution.source_section',
                'Description' => 'intent.primary_goal',
                'SIP_Range' => 'intent.sip_range',
                'Existing_MF' => 'intent.has_existing_mf',
                'Tool_Summary' => 'tool_outputs',
                'Consent_Timestamp' => 'consent.timestamp',
                'Event_ID' => 'event_id',
            ],
        ],
        // 2. MyAppz Incoming Webhook (optional dual-sync back into MyAppz CRM)
        'myappz_webhook' => [
            'enabled' => false,
            'url' => 'https://YOUR_MYAPPZ_INCOMING_WEBHOOK_URL',
            'headers' => [],
            // Empty field_map forwards the full normalised JSON payload
            'field_map' => [],
        ],
        // 3. Zapier / Make / Google Sheets Webhook (optional)
        'generic_webhook' => [
            'enabled' => false,
            'url' => '',
            'headers' => [],
            'field_map' => [],
        ],
    ],
];
