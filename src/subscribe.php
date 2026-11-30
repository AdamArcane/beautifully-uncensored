<?php
declare(strict_types=1);

// This file is served by PHP-FPM. Keep the SendPortal token in the site's .env,
// one directory above the public _site directory, never in this file or HTML.
function setting(string $name): string
{
    $value = getenv($name);
    if ($value !== false) {
        return $value;
    }

    $config = dirname(__DIR__) . '/.env';
    if (!is_readable($config)) {
        return '';
    }
    foreach (file($config, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        if (!str_starts_with(trim($line), $name . '=')) {
            continue;
        }
        return trim(trim(substr(trim($line), strlen($name) + 1)), " \t\n\r\0\x0B\"'");
    }
    return '';
}

function finish(string $result): never
{
    header('Cache-Control: no-store');
    header('Location: /?signup=' . rawurlencode($result) . '#updates', true, 303);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST', true, 405);
    exit;
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://beautifullyuncensored.com') {
    http_response_code(403);
    exit;
}

if (!empty($_POST['website'])) {
    finish('success'); // Honeypot: do not tell bots the submission was discarded.
}

$email = is_string($_POST['email'] ?? null) ? trim($_POST['email']) : '';
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL) || ($_POST['consent'] ?? '') !== 'yes') {
    finish('invalid');
}

$url = rtrim(setting('SENDPORTAL_URL'), '/');
$token = setting('SENDPORTAL_TOKEN');
$tag = setting('SENDPORTAL_TAG_ID');
if (!str_starts_with($url, 'https://') || $token === '' || !function_exists('curl_init')) {
    error_log('Beautifully Uncensored signup: SendPortal is not configured');
    finish('error');
}

$payload = ['email' => $email];
if ($tag !== '' && ctype_digit($tag)) {
    $payload['tags'] = [(int) $tag];
}

$request = curl_init($url . '/api/v1/subscribers');
curl_setopt_array($request, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_THROW_ON_ERROR),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Accept: application/json',
        'Content-Type: application/json',
        'Authorization: Bearer ' . $token,
    ],
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_FOLLOWLOCATION => false,
]);
$response = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
curl_close($request);

if ($response === false || $status < 200 || $status >= 300) {
    error_log('Beautifully Uncensored signup: SendPortal request failed (HTTP ' . $status . ')');
    finish('error');
}

// SendPortal keeps an existing subscriber's unsubscribe state when the email
// already exists. Never pass unsubscribed_at to silently opt someone back in.
finish('success');
