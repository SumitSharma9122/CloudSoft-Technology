<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Candidate Portal
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// GET /api/candidate/applications — Candidate's own applications
$router->get('/api/candidate/applications', function (array $params): void {
    global $db;

    $candidate = docToArray($GLOBALS['candidate']);
    $apps = $db->selectCollection('applications')->find(
        ['email' => $candidate['email']],
        ['sort' => ['submittedAt' => -1]]
    )->toArray();

    $mapped = [];
    foreach ($apps as $app) {
        $mapped[] = mapApplication(docToArray($app));
    }

    jsonResponse(['applications' => $mapped]);
}, ['authRequired', 'loadCandidate']);

// POST /api/candidate/job-alerts — Candidate job alert subscription
$router->post('/api/candidate/job-alerts', function (array $params): void {
    global $db;

    $candidate = docToArray($GLOBALS['candidate']);
    $body = requestBody();

    $preferences = [
        'department' => trim((string)($body['department'] ?? 'All')),
        'location'   => trim((string)($body['location'] ?? 'All')),
        'type'       => trim((string)($body['type'] ?? 'All')),
    ];

    $now = nowIso();
    $db->selectCollection('jobAlerts')->updateOne(
        ['email' => $candidate['email']],
        [
            '$set'         => ['email' => $candidate['email'], 'preferences' => $preferences, 'updatedAt' => $now],
            '$setOnInsert' => ['createdAt' => $now],
        ],
        ['upsert' => true]
    );

    jsonResponse(['message' => "Job alerts enabled for {$candidate['email']}."]);
}, ['authRequired', 'loadCandidate']);

// POST /api/candidate-portal/lookup — Lookup applications by email
$router->post('/api/candidate-portal/lookup', function (array $params): void {
    global $db;

    $email = strtolower(trim((string)bodyParam('email')));
    if (!$email) {
        jsonResponse(['error' => 'Email is required'], 400);
    }

    $apps = $db->selectCollection('applications')->find(
        ['email' => $email],
        ['sort' => ['submittedAt' => -1]]
    )->toArray();

    $mapped = [];
    foreach ($apps as $app) {
        $mapped[] = mapApplication(docToArray($app));
    }

    jsonResponse(['applications' => $mapped]);
});

// PATCH /api/candidate/applications/:id/withdraw — Withdraw application (authenticated)
$router->patch('/api/candidate/applications/:id/withdraw', function (array $params): void {
    global $db;

    $candidate = docToArray($GLOBALS['candidate']);

    try {
        $result = $db->selectCollection('applications')->findOneAndUpdate(
            [
                '_id'   => new MongoDB\BSON\ObjectId($params['id']),
                'email' => $candidate['email'],
            ],
            ['$set' => ['status' => 'Withdrawn', 'reviewedAt' => nowIso()]],
            ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
        );
    } catch (\Throwable $e) {
        $result = null;
    }

    if (!$result) {
        jsonResponse(['error' => 'Application not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($candidate, 'withdraw', 'application', (string)$result['_id'], $resultArr['jobTitle'] ?? '');

    jsonResponse(['application' => mapApplication($resultArr)]);
}, ['authRequired', 'loadCandidate']);

// PATCH /api/candidate-portal/applications/:id/withdraw — Withdraw by email (unauthenticated)
$router->patch('/api/candidate-portal/applications/:id/withdraw', function (array $params): void {
    global $db;

    $email = strtolower(trim((string)bodyParam('email')));
    if (!$email) {
        jsonResponse(['error' => 'Email is required'], 400);
    }

    try {
        $result = $db->selectCollection('applications')->findOneAndUpdate(
            [
                '_id'   => new MongoDB\BSON\ObjectId($params['id']),
                'email' => $email,
            ],
            ['$set' => ['status' => 'Withdrawn', 'reviewedAt' => nowIso()]],
            ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
        );
    } catch (\Throwable $e) {
        $result = null;
    }

    if (!$result) {
        jsonResponse(['error' => 'Application not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit(
        ['email' => $email, 'role' => 'Candidate', 'memberId' => (string)$result['_id']],
        'withdraw', 'application', (string)$result['_id'], $resultArr['jobTitle'] ?? ''
    );

    jsonResponse(['application' => mapApplication($resultArr)]);
});
