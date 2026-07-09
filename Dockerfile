# ═══════════════════════════════════════════
# CloudSoft Technology — Multi-stage Dockerfile (PHP)
# ═══════════════════════════════════════════

# Stage 1: Build the React frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --production=false
COPY frontend/ ./
RUN npm run build

# Stage 2: Install PHP backend dependencies
FROM composer:2 AS backend-build
WORKDIR /app/backend
COPY backend/composer.json ./
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Stage 3: Production PHP server
FROM php:8.2-fpm-alpine AS production
WORKDIR /app

# Install MongoDB and Sodium extensions
RUN apk add --no-cache autoconf g++ make openssl-dev libsodium-dev && \
    pecl install mongodb && \
    docker-php-ext-enable mongodb && \
    docker-php-ext-install sodium && \
    docker-php-ext-install opcache && \
    apk del autoconf g++ make

# Install nginx for serving
RUN apk add --no-cache nginx

# Create non-root user for security
RUN addgroup -g 1001 -S cloudsoft && \
    adduser -S cloudsoft -u 1001

# Copy backend source and dependencies
COPY backend/public ./backend/public/
COPY backend/src ./backend/src/
COPY backend/.env ./backend/
COPY backend/php.ini /usr/local/etc/php/conf.d/custom.ini
COPY --from=backend-build /app/backend/vendor ./backend/vendor/

# Copy built frontend from Stage 1
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

# Nginx config for PHP-FPM
RUN echo 'server { \
    listen 8081; \
    server_name _; \
    root /app/frontend/dist; \
    index index.html; \
    location /api/ { \
        fastcgi_pass 127.0.0.1:9000; \
        fastcgi_param SCRIPT_FILENAME /app/backend/public/index.php; \
        include fastcgi_params; \
        fastcgi_param REQUEST_URI $request_uri; \
        fastcgi_param REQUEST_METHOD $request_method; \
        fastcgi_param HTTP_AUTHORIZATION $http_authorization; \
    } \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/http.d/default.conf

# Environment
ENV APP_ENV=production
ENV PORT=8081

# Expose port
EXPOSE 8081

# Start script
RUN echo '#!/bin/sh' > /app/start.sh && \
    echo 'php-fpm -D && nginx -g "daemon off;"' >> /app/start.sh && \
    chmod +x /app/start.sh

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8081/api/health || exit 1

CMD ["/app/start.sh"]
