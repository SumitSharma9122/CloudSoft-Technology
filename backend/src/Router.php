<?php
/**
 * ═══════════════════════════════════════════
 * CloudSoft Technology — Lightweight Router
 * ═══════════════════════════════════════════
 * Regex-based router with path parameter extraction
 * and middleware chain support.
 */

declare(strict_types=1);

namespace CloudSoft;

class Router
{
    /** @var array<string, array{pattern: string, handler: callable, middleware: array}> */
    private array $routes = [];

    /**
     * Register a route.
     *
     * @param string   $method     HTTP method (GET, POST, PATCH, DELETE)
     * @param string   $path       Route pattern, e.g. /api/jobs/:id
     * @param callable $handler    fn(array $params): void
     * @param array    $middleware Array of middleware callables
     */
    public function add(string $method, string $path, callable $handler, array $middleware = []): void
    {
        // Convert :param to named capture groups
        $pattern = preg_replace('#:([a-zA-Z_]+)#', '(?P<$1>[^/]+)', $path);
        $pattern = '#^' . $pattern . '$#';

        $this->routes[] = [
            'method'     => strtoupper($method),
            'pattern'    => $pattern,
            'handler'    => $handler,
            'middleware'  => $middleware,
        ];
    }

    /** Convenience methods */
    public function get(string $path, callable $handler, array $middleware = []): void
    {
        $this->add('GET', $path, $handler, $middleware);
    }

    public function post(string $path, callable $handler, array $middleware = []): void
    {
        $this->add('POST', $path, $handler, $middleware);
    }

    public function patch(string $path, callable $handler, array $middleware = []): void
    {
        $this->add('PATCH', $path, $handler, $middleware);
    }

    public function delete(string $path, callable $handler, array $middleware = []): void
    {
        $this->add('DELETE', $path, $handler, $middleware);
    }

    public function dispatch(string $method, string $uri): void
    {
        $method = strtoupper($method);
        $startTime = microtime(true);

        foreach ($this->routes as $route) {
            if ($route['method'] !== $method) {
                continue;
            }

            if (preg_match($route['pattern'], $uri, $matches)) {
                // Extract named parameters
                $params = array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);

                // Store params globally for middleware/handler access
                $GLOBALS['routeParams'] = $params;

                // Run middleware chain
                foreach ($route['middleware'] as $mw) {
                    // Resolve string middleware names to functions
                    if (is_string($mw) && function_exists($mw)) {
                        $mw = $mw(...);
                    }
                    if (!is_callable($mw)) {
                        continue;
                    }
                    $result = $mw($params);
                    if ($result === false) {
                        return; // Middleware rejected the request
                    }
                }

                // Run handler
                try {
                    ($route['handler'])($params);
                } catch (\Throwable $e) {
                    Logger::error('Route error', [
                        'message' => $e->getMessage(),
                        'trace' => $e->getTraceAsString()
                    ]);
                    if (IS_PRODUCTION) {
                        jsonResponse(['error' => 'Internal server error'], 500);
                    } else {
                        jsonResponse(['error' => $e->getMessage()], 500);
                    }
                }

                $duration = microtime(true) - $startTime;
                if ($duration > 1.0) {
                    Logger::warn('Slow request detected', ['duration' => $duration, 'uri' => $uri]);
                }
                return;
            }
        }

        // No route matched
        jsonResponse(['error' => 'Not Found'], 404);
    }
}

/**
 * Send a JSON response and exit.
 */
function jsonResponse(array|object $data, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
