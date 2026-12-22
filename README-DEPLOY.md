# Shah Financial Website — GoDaddy Deployment Guide

## 1. What is in this folder
- `dist/` — Production static build ready to upload directly into GoDaddy `public_html/` (includes `index.html`, relative `./assets/`, `.htaccess`, `robots.txt`, `llms.txt`, and `lead.php`).
- `server/crm-config.example.php` — Config template for Zoho CRM / Zoho Flow / MyAppz / Zapier / Make.

## 2. How to deploy on GoDaddy (cPanel with PHP)
1. Upload the entire contents of `dist/` into `public_html/` (or your target subdomain folder).
2. Copy `server/crm-config.example.php` to **one folder ABOVE `public_html`** and rename it `crm-config.php` so your webhook secrets are never web-accessible.
3. Open `crm-config.php`, paste your **Zoho Flow / Zoho CRM webhook URL** (and/or MyAppz incoming webhook URL), and set `'enabled' => true`.
4. Submit one test enquiry on the live page and verify it arrives in Zoho CRM (and in `shahfin-leads.jsonl` above `public_html`).

## 3. Replacing WordPress on shahfin.com
If replacing the existing WordPress site, uncomment the legacy URL redirects in `.htaccess` (e.g. `/about-us/`, `/contact-us/`, `/our-approach/`) and keep `/disclosure/`, `/privacy-policy/`, and `/disclaimer/` accessible or hosted alongside.

## 4. Rebuilding locally
```bash
npm install
npm run build
```
