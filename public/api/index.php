<?php
// Simple JSON file-backed backend for Sande Ronald portfolio
// Endpoints (GET/POST via ?action=...):
//  - contact   (POST)  save contact message
//  - subscribe (POST)  save newsletter email
//  - messages  (GET)   list contact messages (admin, requires ?key=ADMIN_KEY)
//  - subscribers (GET) list subscribers (admin, requires ?key=ADMIN_KEY)
//  - health    (GET)   health check

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// CORS (allow same-origin + local dev)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost',
  'http://127.0.0.1',
  'https://tumbulaamanyi-code.github.io',
];
if ($origin && in_array($origin, $allowed, true)) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type');
}
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

$ADMIN_KEY = getenv('PORTFOLIO_ADMIN_KEY') ?: 'sande-admin-2026';
$DATA_DIR = __DIR__ . DIRECTORY_SEPARATOR . 'data';
$CONTACT_FILE = $DATA_DIR . DIRECTORY_SEPARATOR . 'messages.json';
$SUB_FILE = $DATA_DIR . DIRECTORY_SEPARATOR . 'subscribers.json';

function ensure_data_dir($dir) {
  if (!is_dir($dir)) { @mkdir($dir, 0775, true); }
  $ht = $dir . DIRECTORY_SEPARATOR . '.htaccess';
  if (!file_exists($ht)) { @file_put_contents($ht, "Deny from all\n"); }
}
function read_json($file) {
  if (!file_exists($file)) return [];
  $raw = @file_get_contents($file);
  $data = json_decode($raw ?: '[]', true);
  return is_array($data) ? $data : [];
}
function write_json($file, $data) {
  $tmp = $file . '.tmp';
  $fp = @fopen($tmp, 'c+');
  if (!$fp) return false;
  if (!flock($fp, LOCK_EX)) { fclose($fp); return false; }
  ftruncate($fp, 0);
  fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
  fflush($fp);
  flock($fp, LOCK_UN);
  fclose($fp);
  return @rename($tmp, $file);
}
function body_json() {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw ?: '', true);
  if (is_array($data)) return $data;
  // fallback to form-encoded
  return $_POST;
}
function respond($ok, $payload = [], $code = 200) {
  http_response_code($code);
  echo json_encode(array_merge(['ok' => $ok], $payload), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}
function clean($v, $max = 2000) {
  $v = is_string($v) ? trim($v) : '';
  $v = str_replace(["\0", "\r"], '', $v);
  if (strlen($v) > $max) $v = substr($v, 0, $max);
  return $v;
}
function valid_email($e) { return (bool)filter_var($e, FILTER_VALIDATE_EMAIL); }

ensure_data_dir($DATA_DIR);
$action = $_GET['action'] ?? ($_POST['action'] ?? 'health');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($action === 'health') {
  respond(true, ['status' => 'ok', 'time' => gmdate('c'), 'service' => 'sande-portfolio-backend']);
}

if ($action === 'contact') {
  if ($method !== 'POST') respond(false, ['error' => 'Method not allowed'], 405);
  $b = body_json();
  $name = clean($b['name'] ?? '', 120);
  $email = clean($b['email'] ?? '', 160);
  $phone = clean($b['phone'] ?? '', 60);
  $subject = clean($b['subject'] ?? '', 160);
  $message = clean($b['message'] ?? '', 5000);

  if ($name === '' || $message === '') respond(false, ['error' => 'Name and message are required.'], 422);
  if ($email !== '' && !valid_email($email)) respond(false, ['error' => 'Invalid email address.'], 422);
  if (strlen($message) < 10) respond(false, ['error' => 'Message is too short.'], 422);

  $entry = [
    'id' => bin2hex(random_bytes(8)),
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'subject' => $subject,
    'message' => $message,
    'created_at' => gmdate('c'),
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    'user_agent' => substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 300),
  ];
  $all = read_json($CONTACT_FILE);
  $all[] = $entry;
  if (!write_json($CONTACT_FILE, $all)) respond(false, ['error' => 'Could not save message.'], 500);

  // Best-effort notification email (works if mail is configured on server)
  $to = 'sanderonald456@gmail.com';
  $mailSubj = 'New portfolio message: ' . ($subject ?: 'No subject');
  $mailBody = "Name: $name\nEmail: $email\nPhone: $phone\nSubject: $subject\n\n$message\n";
  @mail($to, $mailSubj, $mailBody, 'From: no-reply@localhost');

  respond(true, ['message' => 'Thank you! Your message has been received. I will get back to you soon.']);
}

if ($action === 'subscribe') {
  if ($method !== 'POST') respond(false, ['error' => 'Method not allowed'], 405);
  $b = body_json();
  $email = clean($b['email'] ?? '', 160);
  if (!valid_email($email)) respond(false, ['error' => 'A valid email is required.'], 422);
  $all = read_json($SUB_FILE);
  foreach ($all as $s) { if (strtolower($s['email'] ?? '') === strtolower($email)) { respond(true, ['message' => 'You are already subscribed.']); } }
  $all[] = ['id' => bin2hex(random_bytes(6)), 'email' => $email, 'created_at' => gmdate('c'), 'ip' => $_SERVER['REMOTE_ADDR'] ?? ''];
  if (!write_json($SUB_FILE, $all)) respond(false, ['error' => 'Could not save subscription.'], 500);
  respond(true, ['message' => 'Subscribed successfully. Thank you!']);
}

if ($action === 'messages' || $action === 'subscribers') {
  if ($method !== 'GET') respond(false, ['error' => 'Method not allowed'], 405);
  $key = $_GET['key'] ?? '';
  if (!$key || !hash_equals($ADMIN_KEY, $key)) respond(false, ['error' => 'Unauthorized'], 401);
  $file = $action === 'messages' ? $CONTACT_FILE : $SUB_FILE;
  $all = read_json($file);
  respond(true, ['count' => count($all), 'items' => array_reverse($all)]);
}

respond(false, ['error' => 'Unknown action'], 404);
