<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Candidate Authentication
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// POST /api/candidate-auth/register
$router->post('/api/candidate-auth/register', function (array $params): void {
    global $db;

    $name = sanitizeString((string)bodyParam('name'));
    $email = strtolower(sanitizeString((string)bodyParam('email')));
    $password = trim((string)bodyParam('password'));

    if (!$name || !$email || !$password) {
        jsonResponse(['error' => 'Name, email, and password are required'], 400);
    }
    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Invalid email address'], 400);
    }
    if (strlen($name) > 100) {
        jsonResponse(['error' => 'Name is too long'], 400);
    }

    $policyError = validatePasswordPolicy($password);
    if ($policyError) {
        jsonResponse(['error' => $policyError], 400);
    }

    $exists = $db->selectCollection('candidateUsers')->findOne(['email' => $email]);
    if ($exists) {
        jsonResponse(['error' => 'Candidate account already exists'], 409);
    }

    $candidate = [
        'name'         => $name,
        'email'        => $email,
        'role'         => 'Candidate',
        'passwordHash' => createPasswordHash($password),
        'status'       => 'active',
        'createdAt'    => nowIso(),
    ];

    $result = $db->selectCollection('candidateUsers')->insertOne($candidate);
    $candidate['_id'] = $result->getInsertedId();

    logAudit($candidate, 'register', 'candidate', (string)$candidate['_id'], $email);

    jsonResponse([
        'token'     => signToken($candidate, 'candidate'),
        'candidate' => mapCandidateUser($candidate),
    ], 201);
}, [rateLimit('candidate_register', 10, 15 * 60)]);

// POST /api/candidate-auth/login
$router->post('/api/candidate-auth/login', function (array $params): void {
    global $db;

    $email = strtolower(sanitizeString((string)bodyParam('email')));
    $password = trim((string)bodyParam('password'));

    if (!$email || !$password) {
        jsonResponse(['error' => 'Email and password are required'], 400);
    }

    $candidate = $db->selectCollection('candidateUsers')->findOne(['email' => $email]);
    $passwordHash = $candidate ? (string)($candidate['passwordHash'] ?? '') : '$scrypt$N=16384,r=8,p=1$c2FsdHNhbHQ$dHVtbXlkdW1teQ=='; // dummy hash for timing protection
    
    $isValid = verifyPassword($password, $passwordHash);
    
    if (!$candidate || ($candidate['status'] ?? '') !== 'active' || !$isValid) {
        // Log failed attempt silently if needed
        jsonResponse(['error' => 'Invalid credentials'], 401);
    }

    $candidateArr = docToArray($candidate);
    logAudit($candidateArr, 'login', 'candidate', (string)$candidate['_id'], $email);

    jsonResponse([
        'token'     => signToken($candidateArr, 'candidate'),
        'candidate' => mapCandidateUser($candidateArr),
    ]);
}, [rateLimit('candidate_login', 10, 15 * 60)]);

// GET /api/candidate-auth/me
$router->get('/api/candidate-auth/me', function (array $params): void {
    $candidate = $GLOBALS['candidate'];
    jsonResponse(['candidate' => mapCandidateUser(docToArray($candidate))]);
}, ['authRequired', 'loadCandidate']);
