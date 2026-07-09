<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — Bootstrap
 * ═══════════════════════════════════════════
 * Loads environment, connects to MongoDB,
 * seeds defaults, and creates indexes.
 */

declare(strict_types=1);

// ── Load .env ──
$envPath = __DIR__ . '/../.env';
if (file_exists($envPath)) {
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        $eqPos = strpos($line, '=');
        if ($eqPos === false) {
            continue;
        }
        $key = trim(substr($line, 0, $eqPos));
        $value = trim(substr($line, $eqPos + 1));
        // Strip surrounding quotes
        if ((str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))) {
            $value = substr($value, 1, -1);
        }
        $_ENV[$key] = $value;
        putenv("$key=$value");
    }
}

// ── Configuration Constants ──
define('IS_PRODUCTION', ($_ENV['APP_ENV'] ?? 'development') === 'production');
define('APP_PORT', (int)($_ENV['PORT'] ?? 8081));
define('MONGODB_URI', $_ENV['MONGODB_URI'] ?? 'mongodb://127.0.0.1:27017');
define('DB_NAME', $_ENV['MONGODB_DB_NAME'] ?? 'cloudsoft_technology');
define('AUTH_TOKEN_SECRET', $_ENV['AUTH_TOKEN_SECRET'] ?? 'cloudsoft-local-secret');

$allowedOriginsRaw = $_ENV['ALLOWED_ORIGINS'] ?? 'http://localhost:5173,http://localhost:8081';
define('ALLOWED_ORIGINS', array_map('trim', explode(',', $allowedOriginsRaw)));

// ── Default Data ──
define('DEFAULT_MEMBERS', [
    [
        'name' => 'Sumit Sharma',
        'email' => 'sumitsharma155@cloudsofttechnology.in',
        'role' => 'Admin',
        'password' => $_ENV['DEFAULT_ADMIN_PASSWORD'] ?? 'Bagodar@9166',
    ],
]);

define('DEFAULT_JOBS', []);

define('COMPANY_JSON', [
    'name' => 'CloudSoft Technology',
    'tagline' => 'Premium AI, cloud, web, and app delivery',
    'specialties' => ['AI and ML', 'Cloud engineering', 'Website development', 'Application development'],
    'hq' => 'Hazaribagh, Jharkhand, India',
    'presence' => 'India',
]);

define('SERVICES_JSON', [
    'services' => [
        ['title' => 'AI Product Engineering', 'description' => 'Copilots, retrieval systems, MLOps, and automation programs.'],
        ['title' => 'Cloud and Platform', 'description' => 'Secure cloud engineering, modernization, SRE, and cost optimization.'],
        ['title' => 'Enterprise Web', 'description' => 'Premium React experiences, content systems, portals, and analytics-enabled journeys.'],
        ['title' => 'Mobile and Apps', 'description' => 'Cross-platform product development with lifecycle support and performance optimization.'],
    ],
]);

define('CASE_STUDIES_JSON', [
    'caseStudies' => [
        ['client' => 'NovaBank', 'category' => 'AI Risk Intelligence', 'outcome' => 'Reduced manual underwriting review time by 61%.'],
        ['client' => 'Velora Commerce', 'category' => 'Performance Commerce Platform', 'outcome' => 'Lifted conversion by 34% after replatforming.'],
        ['client' => 'PulseCare', 'category' => 'Patient Experience App', 'outcome' => 'Reached 4.8 app rating with 52% faster onboarding.'],
    ],
]);

// ── Connect to MongoDB ──
$mongoClient = new MongoDB\Client(MONGODB_URI, [
    'maxPoolSize'              => 20,
    'minPoolSize'              => 2,
    'maxIdleTimeMS'            => 30000,
    'connectTimeoutMS'         => 10000,
    'serverSelectionTimeoutMS' => 10000,
    'retryWrites'              => true,
    'retryReads'               => true,
]);

$db = $mongoClient->selectDatabase(DB_NAME);

// ── Ensure Database Indexes ──
function ensureDatabaseIndexes(MongoDB\Database $db): void
{
    $db->selectCollection('members')->createIndex(['email' => 1], ['unique' => true]);
    $db->selectCollection('candidateUsers')->createIndex(['email' => 1], ['unique' => true]);
    $db->selectCollection('jobs')->createIndex(['createdById' => 1, 'status' => 1]);
    $db->selectCollection('applications')->createIndex(['email' => 1, 'submittedAt' => -1]);
    $db->selectCollection('applications')->createIndex(['ownerMemberId' => 1, 'status' => 1]);
    $db->selectCollection('jobAlerts')->createIndex(['email' => 1], ['unique' => true]);
    $db->selectCollection('communications')->createIndex(['senderId' => 1, 'sentAt' => -1]);
    $db->selectCollection('auditLogs')->createIndex(['createdAt' => -1]);
}

// ── Seed Database ──
function seedDatabase(MongoDB\Database $db): void
{
    $members = $db->selectCollection('members');
    $jobs = $db->selectCollection('jobs');

    if ($members->countDocuments() === 0) {
        $docs = [];
        foreach (DEFAULT_MEMBERS as $m) {
            $docs[] = [
                'name'         => $m['name'],
                'email'        => strtolower($m['email']),
                'role'         => $m['role'],
                'passwordHash' => createPasswordHash($m['password']),
                'status'       => 'active',
                'createdAt'    => nowIso(),
            ];
        }
        $members->insertMany($docs);
    }

    if ($jobs->countDocuments() === 0 && count(DEFAULT_JOBS) > 0) {
        $recruiter = $members->findOne(['email' => 'recruiter@cloudsofttechnology.in']);
        $now = nowIso();
        $docs = [];
        foreach (DEFAULT_JOBS as $j) {
            $docs[] = array_merge($j, [
                'createdById'   => $recruiter ? (string)$recruiter['_id'] : null,
                'createdByName' => $recruiter ? $recruiter['name'] : 'CloudSoft Recruiter',
                'createdAt'     => $now,
                'updatedAt'     => $now,
            ]);
        }
        $jobs->insertMany($docs);
    }
}

// Run on startup (only once per server start to save performance)
$seedLock = sys_get_temp_dir() . '/cloudsoft_db_seeded.lock';
if (!file_exists($seedLock)) {
    try {
        ensureDatabaseIndexes($db);
        seedDatabase($db);
        @file_put_contents($seedLock, '1');
    } catch (\Throwable $e) {
        // Don't crash on index/seed issues — log and continue
        error_log('Bootstrap warning: ' . $e->getMessage());
    }
}
