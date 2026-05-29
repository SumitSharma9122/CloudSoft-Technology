// ═══════════════════════════════════════════
// CloudSoft Technology — PM2 Ecosystem Config
// ═══════════════════════════════════════════
// Usage:
//   pm2 start ecosystem.config.js        # Start
//   pm2 reload ecosystem.config.js       # Zero-downtime reload
//   pm2 stop cloudsoft-api               # Stop
//   pm2 logs cloudsoft-api               # View logs
//   pm2 monit                            # Monitor dashboard

module.exports = {
  apps: [
    {
      name: "cloudsoft-api",
      script: "./backend/index.js",
      cwd: __dirname,
      instances: "max",            // Use all CPU cores (cluster mode)
      exec_mode: "cluster",
      env: {
        NODE_ENV: "development",
        PORT: 8081,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 8081,
      },
      // Restart policy
      max_restarts: 10,
      min_uptime: "10s",
      max_memory_restart: "512M",
      // Logging
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      error_file: "./logs/error.log",
      out_file: "./logs/out.log",
      merge_logs: true,
      // Watch (disabled for production)
      watch: false,
      ignore_watch: ["node_modules", "logs", "frontend/dist"],
    },
  ],
};
