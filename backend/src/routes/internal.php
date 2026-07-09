<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Internal Admin Endpoints
 * ═══════════════════════════════════════════
 * Dashboard, Reports, Jobs CRUD, Applications,
 * Communications, Members, Settings, Audit Logs
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// ═══════════════════════════════════════════
// Dashboard
// ═══════════════════════════════════════════

$router->get('/api/internal/dashboard', function (array $params): void {
    $member = docToArray($GLOBALS['member']);
    jsonResponse(buildDashboard($member));
}, ['authRequired', 'loadMember']);

// ═══════════════════════════════════════════
// Reports
// ═══════════════════════════════════════════

$router->get('/api/internal/reports', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $jobFilter = ($member['role'] === 'Recruiter') ? ['createdById' => (string)$member['_id']] : [];
    $applicationFilter = ($member['role'] === 'Recruiter') ? ['ownerMemberId' => (string)$member['_id']] : [];

    $jobs = $db->selectCollection('jobs')->find($jobFilter)->toArray();
    $applications = $db->selectCollection('applications')->find($applicationFilter)->toArray();

    $jobsArr = array_map('docToArray', (array)$jobs);
    $appsArr = array_map('docToArray', (array)$applications);

    $byJob = [];
    foreach ($jobsArr as $job) {
        $jobId = (string)($job['_id'] ?? '');
        $applicants = 0;
        foreach ($appsArr as $app) {
            if (($app['jobId'] ?? '') === $jobId) {
                $applicants++;
            }
        }
        $byJob[] = [
            'id'         => $jobId,
            'title'      => $job['title'] ?? '',
            'applicants' => $applicants,
            'status'     => $job['status'] ?? '',
            'visibility' => $job['visibility'] ?? 'public',
        ];
    }

    $bySource = [];
    foreach ($appsArr as $app) {
        $source = $app['source'] ?? 'Direct';
        $bySource[$source] = ($bySource[$source] ?? 0) + 1;
    }

    $shortlisted = 0;
    $hired = 0;
    foreach ($appsArr as $app) {
        if (($app['status'] ?? '') === 'Shortlisted') $shortlisted++;
        if (($app['status'] ?? '') === 'Hired') $hired++;
    }

    jsonResponse([
        'totals' => [
            'jobs'         => count($jobsArr),
            'applications' => count($appsArr),
            'shortlisted'  => $shortlisted,
            'hired'        => $hired,
        ],
        'byJob'    => $byJob,
        'bySource' => (object)$bySource,
    ]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// ═══════════════════════════════════════════
// Internal Jobs CRUD
// ═══════════════════════════════════════════

// GET /api/internal/jobs
$router->get('/api/internal/jobs', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $filter = ($member['role'] === 'Recruiter') ? ['createdById' => (string)$member['_id']] : [];
    
    $limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
    $skip = max(0, (int)($_GET['skip'] ?? 0));

    $jobs = $db->selectCollection('jobs')->find($filter, [
        'sort' => ['createdAt' => -1],
        'limit' => $limit,
        'skip' => $skip
    ])->toArray();

    $mapped = [];
    foreach ($jobs as $job) {
        $mapped[] = mapJob(docToArray($job));
    }

    jsonResponse(['jobs' => $mapped]);
}, ['authRequired', 'loadMember']);

// POST /api/internal/jobs
$router->post('/api/internal/jobs', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);
    $body = requestBody();
    $now = nowIso();

    // Build skills array
    $skills = [];
    if (isset($body['skills']) && is_array($body['skills'])) {
        foreach ($body['skills'] as $s) {
            $s = trim((string)$s);
            if ($s !== '') $skills[] = $s;
        }
    }

    // Build screening questions
    $screeningQuestions = [];
    if (isset($body['screeningQuestions']) && is_array($body['screeningQuestions'])) {
        foreach ($body['screeningQuestions'] as $item) {
            $q = trim((string)($item['question'] ?? ''));
            if ($q) {
                $screeningQuestions[] = [
                    'question' => $q,
                    'type'     => trim((string)($item['type'] ?? 'text')) ?: 'text',
                ];
            }
        }
    }

    // Build workflow stages
    $workflowStages = [];
    if (isset($body['workflowStages']) && is_array($body['workflowStages'])) {
        foreach ($body['workflowStages'] as $s) {
            $s = trim((string)$s);
            if ($s !== '') $workflowStages[] = $s;
        }
    }

    $job = [
        'title'              => sanitizeString((string)($body['title'] ?? '')),
        'department'         => sanitizeString((string)($body['department'] ?? 'Engineering')),
        'location'           => sanitizeString((string)($body['location'] ?? 'Hazaribagh, Jharkhand, India')),
        'type'               => sanitizeString((string)($body['type'] ?? 'Full-time')),
        'experience'         => sanitizeString((string)($body['experience'] ?? '')),
        'salaryRange'        => sanitizeString((string)($body['salaryRange'] ?? '')),
        'skills'             => $skills,
        'summary'            => sanitizeString((string)($body['summary'] ?? '')),
        'description'        => trim((string)($body['description'] ?? '')), // Description might contain HTML
        'screeningQuestions'  => $screeningQuestions,
        'workflowStages'     => $workflowStages,
        'visibility'         => sanitizeString((string)($body['visibility'] ?? 'public')),
        'publishDate'        => sanitizeString((string)($body['publishDate'] ?? substr($now, 0, 10))),
        'expiryDate'         => sanitizeString((string)($body['expiryDate'] ?? '')),
        'status'             => sanitizeString((string)($body['status'] ?? 'active')),
        'createdById'        => (string)$member['_id'],
        'createdByName'      => $member['name'],
        'createdAt'          => $now,
        'updatedAt'          => $now,
    ];

    if (!$job['title'] || strlen($job['title']) > 150) {
        jsonResponse(['error' => 'Valid job title is required (max 150 chars)'], 400);
    }

    $result = $db->selectCollection('jobs')->insertOne($job);
    $job['_id'] = $result->getInsertedId();

    logAudit($member, 'create', 'job', (string)$job['_id'], $job['title']);

    jsonResponse(['job' => mapJob($job)], 201);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// PATCH /api/internal/jobs/:id
$router->patch('/api/internal/jobs/:id', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);
    $body = requestBody();

    $filter = ['_id' => new MongoDB\BSON\ObjectId($params['id'])];
    if ($member['role'] === 'Recruiter') {
        $filter['createdById'] = (string)$member['_id'];
    }

    $update = ['updatedAt' => nowIso()];

    $fields = ['title', 'department', 'location', 'type', 'experience', 'salaryRange', 'summary', 'description', 'status', 'visibility', 'publishDate', 'expiryDate'];
    foreach ($fields as $field) {
        if (array_key_exists($field, $body)) {
            $update[$field] = trim((string)($body[$field] ?? ''));
        }
    }

    if (isset($body['skills']) && is_array($body['skills'])) {
        $update['skills'] = array_values(array_filter(array_map(fn($s) => trim((string)$s), $body['skills'])));
    }
    if (isset($body['screeningQuestions']) && is_array($body['screeningQuestions'])) {
        $sq = [];
        foreach ($body['screeningQuestions'] as $item) {
            $q = trim((string)($item['question'] ?? ''));
            if ($q) {
                $sq[] = ['question' => $q, 'type' => trim((string)($item['type'] ?? 'text')) ?: 'text'];
            }
        }
        $update['screeningQuestions'] = $sq;
    }
    if (isset($body['workflowStages']) && is_array($body['workflowStages'])) {
        $update['workflowStages'] = array_values(array_filter(array_map(fn($s) => trim((string)$s), $body['workflowStages'])));
    }

    $result = $db->selectCollection('jobs')->findOneAndUpdate(
        $filter,
        ['$set' => $update],
        ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
    );

    if (!$result) {
        jsonResponse(['error' => 'Job not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($member, 'update', 'job', (string)$result['_id'], $resultArr['title'] ?? '');

    jsonResponse(['job' => mapJob($resultArr)]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// POST /api/internal/jobs/:id/duplicate
$router->post('/api/internal/jobs/:id/duplicate', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    try {
        $existing = $db->selectCollection('jobs')->findOne([
            '_id' => new MongoDB\BSON\ObjectId($params['id']),
        ]);
    } catch (\Throwable $e) {
        $existing = null;
    }

    if (!$existing) {
        jsonResponse(['error' => 'Job not found'], 404);
    }

    $existingArr = docToArray($existing);

    if ($member['role'] === 'Recruiter' && ($existingArr['createdById'] ?? '') !== (string)$member['_id']) {
        jsonResponse(['error' => 'Forbidden'], 403);
    }

    $now = nowIso();
    $clone = $existingArr;
    unset($clone['_id']);
    $clone['title'] = ($existingArr['title'] ?? '') . ' Copy';
    $clone['status'] = 'draft';
    $clone['createdById'] = (string)$member['_id'];
    $clone['createdByName'] = $member['name'];
    $clone['createdAt'] = $now;
    $clone['updatedAt'] = $now;

    $result = $db->selectCollection('jobs')->insertOne($clone);
    $clone['_id'] = $result->getInsertedId();

    logAudit($member, 'duplicate', 'job', (string)$clone['_id'], $clone['title']);

    jsonResponse(['job' => mapJob($clone)], 201);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// DELETE /api/internal/jobs/:id
$router->delete('/api/internal/jobs/:id', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $filter = ['_id' => new MongoDB\BSON\ObjectId($params['id'])];
    if ($member['role'] === 'Recruiter') {
        $filter['createdById'] = (string)$member['_id'];
    }

    $result = $db->selectCollection('jobs')->findOneAndDelete($filter);
    if (!$result) {
        jsonResponse(['error' => 'Job not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($member, 'delete', 'job', (string)$result['_id'], $resultArr['title'] ?? '');

    jsonResponse(['message' => 'Job deleted']);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// ═══════════════════════════════════════════
// Internal Applications
// ═══════════════════════════════════════════

// GET /api/internal/applications
$router->get('/api/internal/applications', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $filter = ($member['role'] === 'Recruiter') ? ['ownerMemberId' => (string)$member['_id']] : [];
    
    $limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
    $skip = max(0, (int)($_GET['skip'] ?? 0));

    $apps = $db->selectCollection('applications')->find($filter, [
        'sort' => ['submittedAt' => -1],
        'limit' => $limit,
        'skip' => $skip
    ])->toArray();

    $mapped = [];
    foreach ($apps as $app) {
        $mapped[] = mapApplication(docToArray($app));
    }

    jsonResponse(['applications' => $mapped]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// PATCH /api/internal/applications/:id/status
$router->patch('/api/internal/applications/:id/status', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $nextStatus = trim((string)bodyParam('status'));
    if (!$nextStatus) {
        jsonResponse(['error' => 'Status is required'], 400);
    }

    $filter = ['_id' => new MongoDB\BSON\ObjectId($params['id'])];
    if ($member['role'] === 'Recruiter') {
        $filter['ownerMemberId'] = (string)$member['_id'];
    }

    $result = $db->selectCollection('applications')->findOneAndUpdate(
        $filter,
        ['$set' => ['status' => $nextStatus, 'reviewedAt' => nowIso()]],
        ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
    );

    if (!$result) {
        jsonResponse(['error' => 'Application not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($member, 'status-change', 'application', (string)$result['_id'], $nextStatus);

    jsonResponse(['application' => mapApplication($resultArr)]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// PATCH /api/internal/applications/:id/review
$router->patch('/api/internal/applications/:id/review', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);
    $body = requestBody();

    $filter = ['_id' => new MongoDB\BSON\ObjectId($params['id'])];
    if ($member['role'] === 'Recruiter') {
        $filter['ownerMemberId'] = (string)$member['_id'];
    }

    $review = ['reviewedAt' => nowIso()];
    if (array_key_exists('status', $body)) {
        $review['status'] = trim((string)($body['status'] ?? '')) ?: 'New';
    }
    if (array_key_exists('internalNotes', $body)) {
        $review['internalNotes'] = trim((string)($body['internalNotes'] ?? ''));
    }
    if (array_key_exists('rating', $body)) {
        $review['rating'] = max(0, min(5, (int)($body['rating'] ?? 0)));
    }

    $result = $db->selectCollection('applications')->findOneAndUpdate(
        $filter,
        ['$set' => $review],
        ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
    );

    if (!$result) {
        jsonResponse(['error' => 'Application not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($member, 'review', 'application', (string)$result['_id'], 'rating=' . ($review['rating'] ?? ''));

    jsonResponse(['application' => mapApplication($resultArr)]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// ═══════════════════════════════════════════
// Communications
// ═══════════════════════════════════════════

$router->get('/api/internal/communications', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);

    $filter = ($member['role'] === 'Recruiter') ? ['senderId' => (string)$member['_id']] : [];
    
    $limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
    $skip = max(0, (int)($_GET['skip'] ?? 0));

    $logs = $db->selectCollection('communications')->find($filter, [
        'sort'  => ['sentAt' => -1],
        'limit' => $limit,
        'skip' => $skip
    ])->toArray();

    $mapped = [];
    foreach ($logs as $item) {
        $arr = docToArray($item);
        $arr['id'] = (string)($arr['_id'] ?? '');
        $mapped[] = $arr;
    }

    jsonResponse(['communications' => $mapped]);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

$router->post('/api/internal/communications', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);
    $body = requestBody();

    $entry = [
        'candidateEmail' => strtolower(sanitizeString((string)($body['candidateEmail'] ?? ''))),
        'candidateName'  => sanitizeString((string)($body['candidateName'] ?? '')),
        'subject'        => sanitizeString((string)($body['subject'] ?? '')),
        'body'           => trim((string)($body['body'] ?? '')), // body may have html
        'template'       => sanitizeString((string)($body['template'] ?? '')),
        'senderId'       => (string)$member['_id'],
        'senderName'     => $member['name'],
        'sentAt'         => nowIso(),
    ];

    if (!$entry['candidateEmail'] || !$entry['subject'] || !$entry['body']) {
        jsonResponse(['error' => 'Candidate email, subject, and body are required'], 400);
    }
    if (!isValidEmail($entry['candidateEmail'])) {
        jsonResponse(['error' => 'Invalid candidate email'], 400);
    }

    $result = $db->selectCollection('communications')->insertOne($entry);
    $entry['id'] = (string)$result->getInsertedId();

    logAudit($member, 'communicate', 'communication', $entry['id'], $entry['subject']);

    jsonResponse(['communication' => $entry], 201);
}, ['authRequired', 'loadMember', requireRoles('Admin', 'Recruiter', 'HR')]);

// ═══════════════════════════════════════════
// Members (Admin Only)
// ═══════════════════════════════════════════

$router->get('/api/internal/members', function (array $params): void {
    global $db;

    $members = $db->selectCollection('members')->find([], ['sort' => ['createdAt' => -1]])->toArray();

    $mapped = [];
    foreach ($members as $m) {
        $mapped[] = mapMember(docToArray($m));
    }

    jsonResponse(['members' => $mapped]);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);

$router->post('/api/internal/members', function (array $params): void {
    global $db;
    $reqMember = docToArray($GLOBALS['member']);
    $body = requestBody();

    $name = trim((string)($body['name'] ?? ''));
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $role = trim((string)($body['role'] ?? ''));
    $password = trim((string)($body['password'] ?? ''));

    if (!$name || !$email || !$role || !$password) {
        jsonResponse(['error' => 'Name, email, role, and password are required'], 400);
    }

    $policyError = validatePasswordPolicy($password);
    if ($policyError) {
        jsonResponse(['error' => $policyError], 400);
    }

    $exists = $db->selectCollection('members')->findOne(['email' => $email]);
    if ($exists) {
        jsonResponse(['error' => 'Member already exists'], 409);
    }

    $newMember = [
        'name'         => $name,
        'email'        => $email,
        'role'         => $role,
        'passwordHash' => createPasswordHash($password),
        'status'       => 'active',
        'createdAt'    => nowIso(),
    ];

    $result = $db->selectCollection('members')->insertOne($newMember);
    $newMember['_id'] = $result->getInsertedId();

    logAudit($reqMember, 'create', 'member', (string)$newMember['_id'], $email);

    jsonResponse(['member' => mapMember($newMember)], 201);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);

$router->patch('/api/internal/members/:id', function (array $params): void {
    global $db;
    $reqMember = docToArray($GLOBALS['member']);
    $body = requestBody();

    $update = [];
    if (array_key_exists('name', $body)) $update['name'] = trim((string)($body['name'] ?? ''));
    if (array_key_exists('email', $body)) $update['email'] = strtolower(trim((string)($body['email'] ?? '')));
    if (array_key_exists('role', $body)) $update['role'] = trim((string)($body['role'] ?? ''));
    if (array_key_exists('status', $body)) $update['status'] = trim((string)($body['status'] ?? ''));
    if (array_key_exists('password', $body)) {
        $nextPassword = trim((string)($body['password'] ?? ''));
        if ($nextPassword) {
            $policyError = validatePasswordPolicy($nextPassword);
            if ($policyError) {
                jsonResponse(['error' => $policyError], 400);
            }
            $update['passwordHash'] = createPasswordHash($nextPassword);
        }
    }

    $result = $db->selectCollection('members')->findOneAndUpdate(
        ['_id' => new MongoDB\BSON\ObjectId($params['id'])],
        ['$set' => $update],
        ['returnDocument' => MongoDB\Operation\FindOneAndUpdate::RETURN_DOCUMENT_AFTER]
    );

    if (!$result) {
        jsonResponse(['error' => 'Member not found'], 404);
    }

    $resultArr = docToArray($result);
    logAudit($reqMember, 'update', 'member', (string)$result['_id'], $resultArr['email'] ?? '');

    jsonResponse(['member' => mapMember($resultArr)]);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);

// ═══════════════════════════════════════════
// Settings (Admin Only)
// ═══════════════════════════════════════════

$router->get('/api/internal/settings', function (array $params): void {
    global $db;

    $settings = $db->selectCollection('settings')->findOne(['key' => 'system']);

    if ($settings) {
        $settings = docToArray($settings);
    } else {
        $settings = [
            'key'            => 'system',
            'departments'    => ['Engineering', 'Design', 'AI & ML', 'Cloud & DevOps', 'Product', 'HR', 'Sales'],
            'locations'      => ['Hazaribagh, Jharkhand, India', 'Remote'],
            'jobTypes'       => ['Full-time', 'Part-time', 'Contract', 'Internship'],
            'emailTemplates' => [
                'applicationReceived' => 'Thanks for applying to CloudSoft. We have received your application.',
                'interviewInvite'     => 'You have been shortlisted for the next round.',
                'rejection'           => 'Thank you for your interest in CloudSoft.',
            ],
            'consentText'  => 'I agree to CloudSoft storing and reviewing my application data for hiring purposes.',
            'customFields' => ['Portfolio URL'],
            'branding'     => [
                'primaryColor'   => '#4f7cff',
                'secondaryColor' => '#18b5ff',
                'logoText'       => 'CloudSoft Technology',
            ],
        ];
    }

    jsonResponse(['settings' => $settings]);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);

$router->patch('/api/internal/settings', function (array $params): void {
    global $db;
    $member = docToArray($GLOBALS['member']);
    $body = requestBody();

    $arrayFields = ['departments', 'locations', 'jobTypes', 'customFields'];
    $nextSettings = ['key' => 'system', 'updatedAt' => nowIso()];

    foreach ($arrayFields as $field) {
        $nextSettings[$field] = [];
        if (isset($body[$field]) && is_array($body[$field])) {
            foreach ($body[$field] as $item) {
                $val = trim((string)$item);
                if ($val !== '') $nextSettings[$field][] = $val;
            }
        }
    }

    $nextSettings['emailTemplates'] = $body['emailTemplates'] ?? (object)[];
    $nextSettings['consentText'] = trim((string)($body['consentText'] ?? ''));
    $nextSettings['branding'] = $body['branding'] ?? (object)[];

    $db->selectCollection('settings')->updateOne(
        ['key' => 'system'],
        ['$set' => $nextSettings],
        ['upsert' => true]
    );

    logAudit($member, 'update', 'settings', 'system', 'System settings updated');

    jsonResponse(['settings' => $nextSettings]);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);

// ═══════════════════════════════════════════
// Audit Logs (Admin Only)
// ═══════════════════════════════════════════

$router->get('/api/internal/audit-logs', function (array $params): void {
    global $db;

    $limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
    $skip = max(0, (int)($_GET['skip'] ?? 0));

    $logs = $db->selectCollection('auditLogs')->find([], [
        'sort'  => ['createdAt' => -1],
        'limit' => $limit,
        'skip'  => $skip,
    ])->toArray();

    $mapped = [];
    foreach ($logs as $item) {
        $arr = docToArray($item);
        $arr['id'] = (string)($arr['_id'] ?? '');
        $mapped[] = $arr;
    }

    jsonResponse(['logs' => $mapped]);
}, ['authRequired', 'loadMember', requireRoles('Admin')]);
