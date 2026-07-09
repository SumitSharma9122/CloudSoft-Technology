<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — Structured Logger
 * ═══════════════════════════════════════════
 */

declare(strict_types=1);

namespace CloudSoft;

class Logger
{
    public const INFO = 'INFO';
    public const WARN = 'WARN';
    public const ERROR = 'ERROR';
    public const CRITICAL = 'CRITICAL';

    public static function log(string $level, string $message, array $context = []): void
    {
        $logEntry = [
            'timestamp' => gmdate('Y-m-d\TH:i:s.v\Z'),
            'level' => $level,
            'message' => $message,
            'reqId' => $GLOBALS['requestId'] ?? 'unknown',
            'ip' => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown',
            'method' => $_SERVER['REQUEST_METHOD'] ?? 'CLI',
            'uri' => $_SERVER['REQUEST_URI'] ?? '',
        ];
        
        if (!empty($context)) {
            $logEntry['context'] = $context;
        }

        $json = json_encode($logEntry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        
        if (defined('IS_PRODUCTION') && IS_PRODUCTION) {
            $logDir = __DIR__ . '/../../logs';
            if (!is_dir($logDir)) {
                @mkdir($logDir, 0755, true);
            }
            $date = gmdate('Y-m-d');
            $file = $logDir . "/app-{$date}.log";
            @file_put_contents($file, $json . "\n", FILE_APPEND | LOCK_EX);
        } else {
            error_log($json);
        }
    }

    public static function info(string $message, array $context = []): void { self::log(self::INFO, $message, $context); }
    public static function warn(string $message, array $context = []): void { self::log(self::WARN, $message, $context); }
    public static function error(string $message, array $context = []): void { self::log(self::ERROR, $message, $context); }
    public static function critical(string $message, array $context = []): void { self::log(self::CRITICAL, $message, $context); }
}
