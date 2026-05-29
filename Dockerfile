# ═══════════════════════════════════════════
# CloudSoft Technology — Multi-stage Dockerfile
# ═══════════════════════════════════════════

# Stage 1: Build the React frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --production=false
COPY frontend/ ./
RUN npm run build

# Stage 2: Production Node.js server
FROM node:20-alpine AS production
WORKDIR /app

# Create non-root user for security
RUN addgroup -g 1001 -S cloudsoft && \
    adduser -S cloudsoft -u 1001

# Install backend dependencies only
COPY backend/package.json backend/package-lock.json ./backend/
WORKDIR /app/backend
RUN npm ci --production

# Copy backend source
COPY backend/index.js ./

# Copy built frontend from Stage 1
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

# Environment
ENV NODE_ENV=production
ENV PORT=8081

# Expose port
EXPOSE 8081

# Switch to non-root user
USER cloudsoft

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8081/api/health || exit 1

# Start the server
CMD ["node", "index.js"]
