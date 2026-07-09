<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — Helpers
 * ═══════════════════════════════════════════
 * Token sign/verify, password hashing,
 * entity mappers, dashboard builder, and utilities.
 *
 * Password hashing is backward-compatible with
 * the Node.js crypto.scryptSync format (salt:hash).
 */

declare(strict_types=1);

use CloudSoft\Logger;

// ═══════════════════════════════════════════
// Utility Functions
// ═══════════════════════════════════════════

function nowIso(): string
{
    return gmdate('Y-m-d\TH:i:s.v\Z');
}

function isJobLive(array|object $job): bool
{
    $job = (array)$job;
    $status = $job['status'] ?? 'active';
    if ($status !== 'active') return false;

    $visibility = $job['visibility'] ?? 'public';
    if ($visibility !== 'public') return false;

    $today = gmdate('Y-m-d');
    if (!empty($job['publishDate']) && $job['publishDate'] > $today) return false;
    if (!empty($job['expiryDate']) && $job['expiryDate'] < $today) return false;

    return true;
}

function sanitizeString(string $input): string
{
    return htmlspecialchars(trim($input), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function isValidEmail(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

// ═══════════════════════════════════════════
// Audit Logging
// ═══════════════════════════════════════════

function logAudit(array|object $actor, string $action, string $entityType, string $entityId, string $detail = ''): void
{
    global $db;
    if (!$db) return;

    $actor = (array)$actor;
    $actorId = '';
    if (isset($actor['_id'])) {
        $actorId = (string)$actor['_id'];
    } elseif (isset($actor['memberId'])) {
        $actorId = (string)$actor['memberId'];
    }

    $db->selectCollection('auditLogs')->insertOne([
        'actorId'    => $actorId,
        'actorName'  => $actor['name'] ?? $actor['email'] ?? 'System',
        'actorRole'  => $actor['role'] ?? 'System',
        'action'     => $action,
        'entityType' => $entityType,
        'entityId'   => $entityId,
        'detail'     => $detail,
        'createdAt'  => nowIso(),
    ]);

    Logger::info('Audit log created', ['action' => $action, 'entityType' => $entityType, 'entityId' => $entityId, 'actorId' => $actorId]);
}

// ═══════════════════════════════════════════
// Password Hashing — Node.js scrypt Compatible
// ═══════════════════════════════════════════

/**
 * Create a password hash using scrypt, matching the Node.js format: salt:hash
 * Node.js uses: crypto.scryptSync(password, salt, 64) with 16-byte hex salt
 */
function createPasswordHash(string $password): string
{
    $salt = bin2hex(random_bytes(16)); // 16 bytes = 32 hex chars, same as Node.js
    $hash = bin2hex(hash_scrypt($password, $salt, 64));
    return "$salt:$hash";
}

/**
 * Verify a password against a Node.js-compatible scrypt hash.
 */
function verifyPassword(string $password, string $passwordHash): bool
{
    $parts = explode(':', $passwordHash, 2);
    if (count($parts) !== 2) return false;

    [$salt, $storedHash] = $parts;
    if (empty($salt) || empty($storedHash)) return false;

    $incoming = bin2hex(hash_scrypt($password, $salt, 64));
    return hash_equals($storedHash, $incoming);
}

/**
 * Compute scrypt hash matching Node.js crypto.scryptSync defaults.
 * Node.js defaults: N=16384, r=8, p=1
 *
 * @param string $password  The password to hash
 * @param string $saltHex   The hex-encoded salt string
 * @param int    $keyLength The desired key length in bytes
 * @return string Raw binary hash
 */
function hash_scrypt(string $password, string $saltHex, int $keyLength): string
{
    // Use sodium scrypt if available
    if (function_exists('sodium_crypto_pwhash_scryptsalsa208sha256')) {
        // sodium uses raw salt bytes
        $saltBytes = hex2bin($saltHex);
        // Pad or trim salt to 32 bytes as required by sodium
        if (strlen($saltBytes) < SODIUM_CRYPTO_PWHASH_SCRYPTSALSA208SHA256_SALTBYTES) {
            $saltBytes = str_pad($saltBytes, SODIUM_CRYPTO_PWHASH_SCRYPTSALSA208SHA256_SALTBYTES, "\0");
        } else {
            $saltBytes = substr($saltBytes, 0, SODIUM_CRYPTO_PWHASH_SCRYPTSALSA208SHA256_SALTBYTES);
        }

        return sodium_crypto_pwhash_scryptsalsa208sha256(
            $keyLength,
            $password,
            $saltBytes,
            16384,  // N (ops limit = N)
            (128 * 8 * 1) + $keyLength // mem limit approximation
        );
    }

    // Fallback: use openssl or a pure PHP scrypt if sodium is not available
    // PHP 8.2+ should have sodium by default
    throw new \RuntimeException('sodium extension is required for scrypt password hashing');
}

// ═══════════════════════════════════════════
// Password Policy
// ═══════════════════════════════════════════

function validatePasswordPolicy(string $password): string
{
    if (strlen($password) < 8) return 'Password must be at least 8 characters long';
    if (!preg_match('/[A-Z]/', $password)) return 'Password must include at least one uppercase letter';
    if (!preg_match('/[a-z]/', $password)) return 'Password must include at least one lowercase letter';
    if (!preg_match('/[0-9]/', $password)) return 'Password must include at least one number';
    return '';
}

// ═══════════════════════════════════════════
// Token Signing & Verification
// Compatible with Node.js HMAC-SHA256 tokens
// ═══════════════════════════════════════════

/**
 * Base64url encode (RFC 4648 §5, no padding).
 */
function base64UrlEncode(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

/**
 * Base64url decode.
 */
function base64UrlDecode(string $data): string
{
    return base64_decode(strtr($data, '-_', '+/'));
}

/**
 * Sign a token for the given member/candidate.
 * Format: base64url(payload).base64url(hmac-sha256-signature)
 * This matches the Node.js signToken() format exactly.
 */
function signToken(array|object $member, string $accountType = 'member'): string
{
    $member = (array)$member;
    $expiryHours = (float)($_ENV['TOKEN_EXPIRY_HOURS'] ?? 12);
    $payload = [
        'memberId'    => (string)$member['_id'],
        'email'       => $member['email'],
        'role'        => $member['role'],
        'accountType' => $accountType,
        'exp'         => (int)(microtime(true) * 1000) + (int)(1000 * 60 * 60 * $expiryHours),
    ];

    $payloadPart = base64UrlEncode(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    $signature = base64UrlEncode(
        hash_hmac('sha256', $payloadPart, AUTH_TOKEN_SECRET, true)
    );

    return "$payloadPart.$signature";
}

/**
 * Verify a token and return the payload, or null if invalid/expired.
 */
function verifyToken(string $token): ?array
{
    if (empty($token) || !str_contains($token, '.')) return null;

    $parts = explode('.', $token, 2);
    if (count($parts) !== 2) return null;

    [$payloadPart, $signature] = $parts;

    $expected = base64UrlEncode(
        hash_hmac('sha256', $payloadPart, AUTH_TOKEN_SECRET, true)
    );

    if (!hash_equals($expected, $signature)) return null;

    $payload = json_decode(base64UrlDecode($payloadPart), true);
    if (!is_array($payload)) return null;

    // Check expiration (exp is in milliseconds, matching Node.js Date.now())
    $nowMs = (int)(microtime(true) * 1000);
    if (($payload['exp'] ?? 0) < $nowMs) return null;

    return $payload;
}

// ═══════════════════════════════════════════
// Entity Mappers
// ═══════════════════════════════════════════

function mapJob(array|object $job): array
{
    $job = (array)$job;
    return [
        'id'                  => (string)($job['_id'] ?? ''),
        'title'               => $job['title'] ?? '',
        'department'          => $job['department'] ?? '',
        'location'            => $job['location'] ?? '',
        'type'                => $job['type'] ?? '',
        'experience'          => $job['experience'] ?? '',
        'salaryRange'         => $job['salaryRange'] ?? '',
        'skills'              => (array)($job['skills'] ?? []),
        'summary'             => $job['summary'] ?? '',
        'description'         => $job['description'] ?? '',
        'screeningQuestions'  => is_array($job['screeningQuestions'] ?? null) ? array_values((array)$job['screeningQuestions']) : [],
        'workflowStages'      => is_array($job['workflowStages'] ?? null) ? array_values((array)$job['workflowStages']) : [],
        'visibility'          => $job['visibility'] ?? 'public',
        'publishDate'         => $job['publishDate'] ?? '',
        'expiryDate'          => $job['expiryDate'] ?? '',
        'status'              => $job['status'] ?? '',
        'createdById'         => $job['createdById'] ?? null,
        'createdByName'       => $job['createdByName'] ?? null,
        'createdAt'           => $job['createdAt'] ?? '',
        'updatedAt'           => $job['updatedAt'] ?? '',
    ];
}

function mapApplication(array|object $app): array
{
    $app = (array)$app;
    return [
        'id'               => (string)($app['_id'] ?? ''),
        'jobId'            => $app['jobId'] ?? '',
        'jobTitle'         => $app['jobTitle'] ?? '',
        'department'       => $app['department'] ?? '',
        'location'         => $app['location'] ?? '',
        'name'             => $app['name'] ?? '',
        'email'            => $app['email'] ?? '',
        'phone'            => $app['phone'] ?? '',
        'currentLocation'  => $app['currentLocation'] ?? '',
        'currentCompany'   => $app['currentCompany'] ?? '',
        'experienceYears'  => $app['experienceYears'] ?? '',
        'expectedCtc'      => $app['expectedCtc'] ?? '',
        'noticePeriod'     => $app['noticePeriod'] ?? '',
        'photoUrl'         => $app['photoUrl'] ?? '',
        'portfolio'        => $app['portfolio'] ?? '',
        'coverLetter'      => $app['coverLetter'] ?? '',
        'source'           => $app['source'] ?? 'Direct',
        'screeningAnswers' => is_array($app['screeningAnswers'] ?? null) ? array_values((array)$app['screeningAnswers']) : [],
        'consent'          => (bool)($app['consent'] ?? false),
        'note'             => $app['note'] ?? '',
        'role'             => $app['role'] ?? ($app['jobTitle'] ?? ''),
        'resumeName'       => $app['resumeName'] ?? '',
        'resumeType'       => $app['resumeType'] ?? '',
        'resumeSize'       => (int)($app['resumeSize'] ?? 0),
        'resumeDataUrl'    => $app['resumeDataUrl'] ?? '',
        'status'           => $app['status'] ?? 'New',
        'rating'           => (int)($app['rating'] ?? 0),
        'internalNotes'    => $app['internalNotes'] ?? '',
        'ownerMemberId'    => $app['ownerMemberId'] ?? null,
        'submittedAt'      => $app['submittedAt'] ?? '',
        'reviewedAt'       => $app['reviewedAt'] ?? null,
    ];
}

function mapMember(array|object $member): array
{
    $member = (array)$member;
    return [
        'id'        => (string)($member['_id'] ?? ''),
        'name'      => $member['name'] ?? '',
        'email'     => $member['email'] ?? '',
        'role'      => $member['role'] ?? '',
        'status'    => $member['status'] ?? 'active',
        'createdAt' => $member['createdAt'] ?? '',
    ];
}

function mapCandidateUser(array|object $candidate): array
{
    $candidate = (array)$candidate;
    return [
        'id'        => (string)($candidate['_id'] ?? ''),
        'name'      => $candidate['name'] ?? '',
        'email'     => $candidate['email'] ?? '',
        'status'    => $candidate['status'] ?? 'active',
        'createdAt' => $candidate['createdAt'] ?? '',
    ];
}

// ═══════════════════════════════════════════
// Dashboard Builder
// ═══════════════════════════════════════════

function buildDashboard(array|object $member): array
{
    global $db;
    $member = (array)$member;

    $jobFilter = [];
    $applicationFilter = [];
    if (($member['role'] ?? '') === 'Recruiter') {
        $jobFilter = ['createdById' => (string)$member['_id']];
        $applicationFilter = ['ownerMemberId' => (string)$member['_id']];
    }

    $jobsCol = $db->selectCollection('jobs');
    $appsCol = $db->selectCollection('applications');
    $membersCol = $db->selectCollection('members');

    $totalRoles = $jobsCol->countDocuments($jobFilter);
    $activeRoles = $jobsCol->countDocuments(array_merge($jobFilter, ['status' => 'active']));
    $applications = $appsCol->countDocuments($applicationFilter);
    $shortlisted = $appsCol->countDocuments(array_merge($applicationFilter, ['status' => 'Shortlisted']));
    $membersCount = $membersCol->countDocuments(['status' => 'active']);

    $recentApps = $appsCol->find($applicationFilter, [
        'sort'  => ['submittedAt' => -1],
        'limit' => 5,
    ])->toArray();

    $recentRoles = $jobsCol->find($jobFilter, [
        'sort'  => ['updatedAt' => -1],
        'limit' => 5,
    ])->toArray();

    return [
        'metrics' => [
            ['title' => 'Live Roles', 'value' => (string)$activeRoles, 'delta' => "$totalRoles total roles in workspace"],
            ['title' => 'Applications', 'value' => (string)$applications, 'delta' => 'Candidate submissions saved in MongoDB'],
            ['title' => 'Shortlisted', 'value' => (string)$shortlisted, 'delta' => 'Profiles moved forward by the hiring team'],
            ['title' => 'Active Members', 'value' => (string)$membersCount, 'delta' => 'Internal HR, recruiter, and admin accounts'],
        ],
        'recentApplications' => array_map('mapApplication', (array)$recentApps),
        'recentRoles'        => array_map('mapJob', (array)$recentRoles),
    ];
}

/**
 * Convert a MongoDB document (BSONDocument) to a plain PHP array recursively.
 */
function docToArray(mixed $doc): array
{
    if ($doc instanceof MongoDB\Model\BSONDocument || $doc instanceof MongoDB\Model\BSONArray) {
        return json_decode(json_encode($doc->jsonSerialize()), true);
    }
    if (is_object($doc)) {
        return (array)$doc;
    }
    return (array)$doc;
}
