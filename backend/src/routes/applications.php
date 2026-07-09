<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Applications, Contact, Job Alerts
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// POST /api/applications — Submit an application
$router->post('/api/applications', function (array $params): void {
    global $db;

    $body = requestBody();
    $jobId = sanitizeString((string)($body['jobId'] ?? ''));
    $name = sanitizeString((string)($body['name'] ?? ''));
    $email = strtolower(sanitizeString((string)($body['email'] ?? '')));
    $resumeName = sanitizeString((string)($body['resumeName'] ?? ''));
    $resumeType = sanitizeString((string)($body['resumeType'] ?? ''));
    $resumeDataUrl = trim((string)($body['resumeDataUrl'] ?? ''));
    $resumeSize = (int)($body['resumeSize'] ?? 0);

    if (!$name || !$email) {
        jsonResponse(['error' => 'Name and email are required'], 400);
    }
    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Invalid email address'], 400);
    }
    if (empty($body['consent'])) {
        jsonResponse(['error' => 'Candidate consent is required'], 400);
    }
    if ($resumeDataUrl && !$resumeName) {
        jsonResponse(['error' => 'Resume file metadata is incomplete'], 400);
    }
    if ($resumeSize > 1_500_000) {
        jsonResponse(['error' => 'Resume file is too large. Please keep it under 1.5 MB.'], 400);
    }

    $job = null;
    if ($jobId) {
        try {
            $job = $db->selectCollection('jobs')->findOne([
                '_id' => new MongoDB\BSON\ObjectId($jobId),
                'status' => 'active',
            ]);
        } catch (\Throwable $e) {
            $job = null;
        }
        if (!$job) {
            jsonResponse(['error' => 'Job not found or not accepting applications'], 404);
        }
        $job = docToArray($job);
    }

    $roleTitle = trim((string)($body['role'] ?? ($job ? $job['title'] : 'General Application')));

    // Build screening answers
    $screeningAnswers = [];
    if (isset($body['screeningAnswers']) && is_array($body['screeningAnswers'])) {
        foreach ($body['screeningAnswers'] as $item) {
            $q = sanitizeString((string)($item['question'] ?? ''));
            $a = sanitizeString((string)($item['answer'] ?? ''));
            if ($q) {
                $screeningAnswers[] = ['question' => $q, 'answer' => $a];
            }
        }
    }

    $application = [
        'jobId'             => $job ? (string)($job['_id'] ?? $jobId) : null,
        'jobTitle'          => $job ? $job['title'] : $roleTitle,
        'department'        => $job ? $job['department'] : 'Open',
        'location'          => $job ? $job['location'] : 'Hazaribagh, Jharkhand, India',
        'ownerMemberId'     => $job ? ($job['createdById'] ?? null) : null,
        'name'              => $name,
        'email'             => $email,
        'phone'             => sanitizeString((string)($body['phone'] ?? '')),
        'currentLocation'   => sanitizeString((string)($body['currentLocation'] ?? '')),
        'currentCompany'    => sanitizeString((string)($body['currentCompany'] ?? '')),
        'experienceYears'   => sanitizeString((string)($body['experienceYears'] ?? '')),
        'expectedCtc'       => sanitizeString((string)($body['expectedCtc'] ?? '')),
        'noticePeriod'      => sanitizeString((string)($body['noticePeriod'] ?? '')),
        'photoUrl'          => sanitizeString((string)($body['photoUrl'] ?? '')),
        'portfolio'         => sanitizeString((string)($body['portfolio'] ?? '')),
        'coverLetter'       => sanitizeString((string)($body['coverLetter'] ?? '')),
        'source'            => sanitizeString((string)($body['source'] ?? 'Direct')),
        'screeningAnswers'  => $screeningAnswers,
        'consent'           => true,
        'note'              => sanitizeString((string)($body['note'] ?? '')),
        'role'              => $roleTitle,
        'resumeName'        => $resumeName,
        'resumeType'        => $resumeType,
        'resumeSize'        => $resumeSize,
        'resumeDataUrl'     => $resumeDataUrl,
        'status'            => 'New',
        'rating'            => 0,
        'internalNotes'     => '',
        'submittedAt'       => nowIso(),
    ];

    $result = $db->selectCollection('applications')->insertOne($application);
    $insertedId = (string)$result->getInsertedId();

    logAudit(
        ['name' => $name, 'email' => $email, 'role' => 'Candidate', 'memberId' => $insertedId],
        'apply', 'application', $insertedId, $application['jobTitle']
    );

    $application['_id'] = $result->getInsertedId();

    jsonResponse([
        'message'     => "$name, your application for {$application['jobTitle']} has been received.",
        'application' => mapApplication($application),
    ], 201);
});

// POST /api/contact — Contact form
$router->post('/api/contact', function (array $params): void {
    global $db;

    $body = requestBody();
    $contact = [
        'name'        => sanitizeString((string)($body['name'] ?? '')),
        'email'       => strtolower(sanitizeString((string)($body['email'] ?? ''))),
        'company'     => sanitizeString((string)($body['company'] ?? '')),
        'service'     => sanitizeString((string)($body['service'] ?? '')),
        'message'     => sanitizeString((string)($body['message'] ?? '')),
        'submittedAt' => nowIso(),
    ];

    if ($contact['email'] && !isValidEmail($contact['email'])) {
        jsonResponse(['error' => 'Invalid email address'], 400);
    }

    $db->selectCollection('contacts')->insertOne($contact);

    $displayName = $contact['name'] ?: 'Team';
    jsonResponse([
        'message'    => "$displayName, thanks for reaching out to CloudSoft.",
        'receivedAt' => $contact['submittedAt'],
    ]);
});

// POST /api/job-alerts — Subscribe to job alerts
$router->post('/api/job-alerts', function (array $params): void {
    global $db;

    $body = requestBody();
    $email = strtolower(sanitizeString((string)($body['email'] ?? '')));

    if (!$email || !isValidEmail($email)) {
        jsonResponse(['error' => 'Valid email is required'], 400);
    }

    $preferences = [
        'department' => sanitizeString((string)($body['department'] ?? 'All')),
        'location'   => sanitizeString((string)($body['location'] ?? 'All')),
        'type'       => sanitizeString((string)($body['type'] ?? 'All')),
    ];

    $now = nowIso();
    $db->selectCollection('jobAlerts')->updateOne(
        ['email' => $email],
        [
            '$set'         => ['email' => $email, 'preferences' => $preferences, 'updatedAt' => $now],
            '$setOnInsert' => ['createdAt' => $now],
        ],
        ['upsert' => true]
    );

    jsonResponse(['message' => "Job alerts enabled for $email."]);
});
