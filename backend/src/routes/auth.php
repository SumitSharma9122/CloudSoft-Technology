<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Member Authentication
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// POST /api/auth/login
$router->post('/api/auth/login', function (array $params): void {
    global $db;

    $email = strtolower(sanitizeString((string)bodyParam('email')));
    $password = trim((string)bodyParam('password'));

    if (!$email || !$password) {
        jsonResponse(['error' => 'Email and password are required'], 400);
    }

    $member = $db->selectCollection('members')->findOne(['email' => $email]);
    $passwordHash = $member ? (string)($member['passwordHash'] ?? '') : '$scrypt$N=16384,r=8,p=1$c2FsdHNhbHQ$dHVtbXlkdW1teQ=='; // dummy hash
    
    $isValid = verifyPassword($password, $passwordHash);
    
    if (!$member || ($member['status'] ?? '') !== 'active' || !$isValid) {
        // Log failed attempt silently
        \CloudSoft\Logger::warn('Failed login attempt', ['email' => $email, 'ip' => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? 'unknown']);
        jsonResponse(['error' => 'Invalid credentials'], 401);
    }

    $memberArr = docToArray($member);
    logAudit($memberArr, 'login', 'member', (string)$member['_id'], 'Member signed into internal console');

    jsonResponse([
        'token'  => signToken($memberArr),
        'member' => mapMember($memberArr),
    ]);
}, [rateLimit('auth_login', 10, 15 * 60)]);

// GET /api/auth/me
$router->get('/api/auth/me', function (array $params): void {
    $member = $GLOBALS['member'];
    jsonResponse(['member' => mapMember(docToArray($member))]);
}, ['authRequired', 'loadMember']);
