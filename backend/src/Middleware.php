<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — Middleware
 * ═══════════════════════════════════════════
 * Auth, CORS, rate limiting, and role checks.
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;
use CloudSoft\Logger;

/**
 * Middleware: Verify Bearer token and populate $GLOBALS['auth'].
 * Returns false (rejecting the request) if token is invalid.
 */
function authRequired(array $params): bool
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    $token = '';
    if (str_starts_with($header, 'Bearer ')) {
        $token = substr($header, 7);
    }

    $payload = verifyToken($token);
    if ($payload === null) {
        Logger::warn('Unauthorized access attempt', ['uri' => $_SERVER['REQUEST_URI'] ?? '']);
        jsonResponse(['error' => 'Unauthorized'], 401);
        return false;
    }

    $GLOBALS['auth'] = $payload;
    return true;
}

/**
 * Middleware: Load the authenticated member from MongoDB.
 * Populates $GLOBALS['member'].
 */
function loadMember(array $params): bool
{
    global $db;

    try {
        $memberId = $GLOBALS['auth']['memberId'] ?? '';
        $member = $db->selectCollection('members')->findOne([
            '_id' => new MongoDB\BSON\ObjectId($memberId),
        ]);

        if (!$member || ($member['status'] ?? '') !== 'active') {
            jsonResponse(['error' => 'Member account is inactive'], 401);
            return false;
        }

        $GLOBALS['member'] = $member;
        return true;
    } catch (\Throwable $e) {
        jsonResponse(['error' => 'Invalid session'], 401);
        return false;
    }
}

/**
 * Middleware: Load the authenticated candidate from MongoDB.
 * Populates $GLOBALS['candidate'].
 */
function loadCandidate(array $params): bool
{
    global $db;

    $auth = $GLOBALS['auth'] ?? [];
    if (($auth['accountType'] ?? '') !== 'candidate') {
        jsonResponse(['error' => 'Candidate session required'], 401);
        return false;
    }

    try {
        $candidateId = $auth['memberId'] ?? '';
        $candidate = $db->selectCollection('candidateUsers')->findOne([
            '_id' => new MongoDB\BSON\ObjectId($candidateId),
        ]);

        if (!$candidate || ($candidate['status'] ?? '') !== 'active') {
            jsonResponse(['error' => 'Candidate account is inactive'], 401);
            return false;
        }

        $GLOBALS['candidate'] = $candidate;
        return true;
    } catch (\Throwable $e) {
        jsonResponse(['error' => 'Invalid candidate session'], 401);
        return false;
    }
}

/**
 * Create a middleware that checks if the member has one of the required roles.
 *
 * @param string ...$roles Allowed roles (e.g. 'Admin', 'Recruiter', 'HR')
 * @return callable Middleware function
 */
function requireRoles(string ...$roles): callable
{
    return function (array $params) use ($roles): bool {
        $member = $GLOBALS['member'] ?? null;
        if (!$member || !in_array($member['role'] ?? '', $roles, true)) {
            jsonResponse(['error' => 'Forbidden'], 403);
            return false;
        }
        return true;
    };
}

/**
 * Simple file-based rate limiter.
 *
 * @param string $key      Identifier for the rate limit bucket
 * @param int    $maxHits  Maximum number of requests
 * @param int    $windowSec Time window in seconds
 * @return callable Middleware function
 */
function rateLimit(string $key, int $maxHits, int $windowSec): callable
{
    return function (array $params) use ($key, $maxHits, $windowSec): bool {
        $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['HTTP_X_REAL_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
        // Use first IP if multiple
        $ip = explode(',', $ip)[0];
        $ip = trim($ip);
        if ($ip !== 'unknown' && !filter_var($ip, FILTER_VALIDATE_IP)) {
            $ip = 'unknown';
        }

        $cacheDir = sys_get_temp_dir() . '/cloudsoft_rate_limit';
        if (!is_dir($cacheDir)) {
            @mkdir($cacheDir, 0755, true);
        }

        $file = $cacheDir . '/' . md5($key . '_' . $ip) . '.json';

        $data = ['hits' => 0, 'resetAt' => time() + $windowSec];
        if (file_exists($file)) {
            $raw = @file_get_contents($file);
            if ($raw) {
                $data = json_decode($raw, true) ?: $data;
            }
        }

        // Reset window if expired
        if (time() >= ($data['resetAt'] ?? 0)) {
            $data = ['hits' => 0, 'resetAt' => time() + $windowSec];
        }

        $data['hits']++;

        @file_put_contents($file, json_encode($data), LOCK_EX);

        if ($data['hits'] > $maxHits) {
            Logger::warn('Rate limit exceeded', ['key' => $key, 'ip' => $ip]);
            jsonResponse(['error' => 'Too many requests. Please try again later.'], 429);
            return false;
        }

        return true;
    };
}

/**
 * Get the parsed JSON request body.
 */
function requestBody(): array
{
    return $GLOBALS['requestBody'] ?? [];
}

/**
 * Get a value from the request body with a default.
 */
function bodyParam(string $key, mixed $default = ''): mixed
{
    return $GLOBALS['requestBody'][$key] ?? $default;
}
