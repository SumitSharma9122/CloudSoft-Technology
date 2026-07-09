<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Health, Company, Services, Case Studies
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// GET /api/health
$router->get('/api/health', function (array $params): void {
    global $db;
    jsonResponse([
        'status'             => 'ok',
        'database'           => $db ? DB_NAME : 'disconnected',
        'mongoUriConfigured' => !empty(MONGODB_URI),
        'time'               => nowIso(),
    ]);
});

// GET /api/company
$router->get('/api/company', function (array $params): void {
    jsonResponse(COMPANY_JSON);
});

// GET /api/services
$router->get('/api/services', function (array $params): void {
    jsonResponse(SERVICES_JSON);
});

// GET /api/case-studies
$router->get('/api/case-studies', function (array $params): void {
    jsonResponse(CASE_STUDIES_JSON);
});
