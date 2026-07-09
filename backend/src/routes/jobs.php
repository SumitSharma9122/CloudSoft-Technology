<?php
/**
 * ═══════════════════════════════════════════
 * Routes: Public Jobs
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

use function CloudSoft\jsonResponse;

/** @var \CloudSoft\Router $router */

// GET /api/jobs — List all live public jobs
$router->get('/api/jobs', function (array $params): void {
    global $db;

    $limit = min(200, max(1, (int)($_GET['limit'] ?? 50)));
    $skip = max(0, (int)($_GET['skip'] ?? 0));

    $jobs = $db->selectCollection('jobs')->find([], [
        'sort' => ['createdAt' => -1],
        'limit' => $limit,
        'skip' => $skip
    ])->toArray();

    header('Cache-Control: public, max-age=300'); // Cache for 5 mins in production/browsers

    $liveJobs = [];
    foreach ($jobs as $job) {
        $jobArr = docToArray($job);
        if (isJobLive($jobArr)) {
            $liveJobs[] = mapJob($jobArr);
        }
    }

    jsonResponse(['jobs' => $liveJobs]);
});

// GET /api/jobs/:id — Single job with similar jobs
$router->get('/api/jobs/:id', function (array $params): void {
    global $db;

    try {
        $job = $db->selectCollection('jobs')->findOne([
            '_id' => new MongoDB\BSON\ObjectId($params['id']),
        ]);
    } catch (\Throwable $e) {
        $job = null;
    }

    if (!$job) {
        jsonResponse(['error' => 'Job not found'], 404);
    }

    $jobArr = docToArray($job);
    if (!isJobLive($jobArr)) {
        jsonResponse(['error' => 'Job not found'], 404);
    }

    // Find similar jobs in same department
    $otherJobs = $db->selectCollection('jobs')->find(
        ['_id' => ['$ne' => $job['_id']]],
        ['sort' => ['createdAt' => -1], 'limit' => 6]
    )->toArray();

    $similarJobs = [];
    foreach ($otherJobs as $other) {
        $otherArr = docToArray($other);
        if (isJobLive($otherArr) && ($otherArr['department'] ?? '') === ($jobArr['department'] ?? '')) {
            $similarJobs[] = mapJob($otherArr);
            if (count($similarJobs) >= 3) break;
        }
    }

    header('Cache-Control: public, max-age=300'); // Cache for 5 mins

    jsonResponse([
        'job'         => mapJob($jobArr),
        'similarJobs' => $similarJobs,
    ]);
});
