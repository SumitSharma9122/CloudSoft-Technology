<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — PHP Backend
 * Front Controller (Single Entry Point)
 * ═══════════════════════════════════════════
 * All /api/* requests are routed through this file.
 */

declare(strict_types=1);

// ── Autoload ──
require_once __DIR__ . '/../vendor/autoload.php';

// ── Bootstrap (env, MongoDB, helpers) ──
require_once __DIR__ . '/../src/bootstrap.php';
require_once __DIR__ . '/../src/Logger.php';
require_once __DIR__ . '/../src/Router.php';
require_once __DIR__ . '/../src/Middleware.php';
require_once __DIR__ . '/../src/Helpers.php';

use CloudSoft\Router;
use CloudSoft\Logger;

// ── Generate Request ID ──
$GLOBALS['requestId'] = bin2hex(random_bytes(8));


// ── CORS Headers ──
$allowedOrigins = defined('ALLOWED_ORIGINS') ? ALLOWED_ORIGINS : ['http://localhost:5173'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$isProduction = (getenv('APP_ENV') ?: ($_ENV['APP_ENV'] ?? 'development')) === 'production';

if (!$isProduction) {
    // Development: allow all origins
    header('Access-Control-Allow-Origin: *');
} elseif (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}

header('Access-Control-Allow-Methods: GET, POST, PATCH, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Max-Age: 86400');
header('Content-Type: application/json; charset=utf-8');

// ── Handle CORS Preflight ──
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Security Headers ──
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-XSS-Protection: 1; mode=block');
header("Content-Security-Policy: default-src 'self'; connect-src 'self' https:; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; frame-ancestors 'none';");
header("Permissions-Policy: geolocation=(), microphone=(), camera=()");

if ($isProduction && (getenv('FORCE_HTTPS') === 'true' || ($_ENV['FORCE_HTTPS'] ?? 'false') === 'true')) {
    header('Strict-Transport-Security: max-age=31536000; includeSubDomains; preload');
}

// ── Global Exception Handler ──
set_exception_handler(function (\Throwable $e) {
    Logger::critical('Uncaught exception', [
        'message' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine(),
        'trace' => $e->getTraceAsString()
    ]);
    http_response_code(500);
    if (defined('IS_PRODUCTION') && IS_PRODUCTION) {
        echo json_encode(['error' => 'Internal Server Error'], JSON_UNESCAPED_UNICODE);
    } else {
        echo json_encode(['error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
    }
    exit;
});
set_error_handler(function ($errno, $errstr, $errfile, $errline) {
    if (!(error_reporting() & $errno)) return false;
    throw new \ErrorException($errstr, 0, $errno, $errfile, $errline);
});

// ── Parse JSON Body ──
$rawBody = file_get_contents('php://input');
$GLOBALS['requestBody'] = [];
if ($rawBody) {
    if (strlen($rawBody) > 2097152) { // 2MB limit
        Logger::warn('Request payload too large', ['size' => strlen($rawBody)]);
        http_response_code(413);
        echo json_encode(['error' => 'Payload Too Large']);
        exit;
    }
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $GLOBALS['requestBody'] = $decoded;
    }
}

// ── Initialize Router ──
$router = new Router();

// ── Load Route Files ──
require_once __DIR__ . '/../src/routes/health.php';
require_once __DIR__ . '/../src/routes/auth.php';
require_once __DIR__ . '/../src/routes/candidate_auth.php';
require_once __DIR__ . '/../src/routes/jobs.php';
require_once __DIR__ . '/../src/routes/applications.php';
require_once __DIR__ . '/../src/routes/candidate.php';
require_once __DIR__ . '/../src/routes/internal.php';

// ── Dispatch ──
$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$router->dispatch($method, $uri);
