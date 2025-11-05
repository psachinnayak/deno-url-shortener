# VS Code Devcontainer Configuration

This devcontainer provides a complete development environment for the Deno URL Shortener with all dependencies pre-configured.

## What's Included

- **Deno 2.1.4** - Latest stable Deno runtime
- **Redis 7** - Persistent Redis instance for development
- **VS Code Extensions**:
  - Deno official extension with IntelliSense and formatting
  - Docker extension for container management
  - GitHub Copilot (optional, requires license)
  - Code Runner for quick script execution

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running
- [VS Code](https://code.visualstudio.com/) with the [Remote - Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension

## Getting Started

1. **Open in Container**
   - Open this project in VS Code
   - Press `F1` or `Ctrl+Shift+P` (Windows/Linux) / `Cmd+Shift+P` (Mac)
   - Select **"Remote-Containers: Reopen in Container"**
   - Wait for the container to build (first time takes a few minutes)

2. **Verify Setup**
   ```bash
   # Check Deno version
   deno --version

   # Check Redis connectivity
   redis-cli -h redis ping
   ```

3. **Run the Application**
   ```bash
   deno task start
   ```

   The app will be available at `http://localhost:8000`

## Features

### Automatic Port Forwarding
- Port 8000 (Application) - Forwarded with notifications
- Port 6379 (Redis) - Forwarded silently

### Pre-configured Environment Variables
- `REDIS_HOST=redis` - Points to the Redis container
- `REDIS_PORT=6379`
- `PORT=8000`
- `HOSTNAME=0.0.0.0`
- `BASE_URL=http://localhost:8000`

### Persistent Data
Redis data is persisted in a Docker volume (`redis-data`) so your shortened URLs survive container restarts.

## Useful Commands

```bash
# Run the app
deno task start

# Run with development mode
deno task dev

# Check types
deno check src/app.ts

# Format code
deno fmt

# Lint code
deno lint

# Access Redis CLI
redis-cli -h redis

# View Redis data
redis-cli -h redis KEYS "shortid.*"
```

## Troubleshooting

### Container won't start
- Make sure Docker Desktop is running
- Check Docker has enough resources (at least 4GB RAM recommended)
- Try rebuilding: `F1` → **"Remote-Containers: Rebuild Container"**

### Can't connect to Redis
- Verify Redis is running: `docker ps`
- Check logs: `docker logs <redis-container-id>`
- Ensure `REDIS_HOST=redis` (not localhost)

### Deno extensions not working
- Make sure `deno.enable: true` is set in VS Code settings
- Reload window: `F1` → **"Developer: Reload Window"**

## Customization

Edit `.devcontainer/devcontainer.json` to:
- Add more VS Code extensions
- Change Deno version
- Modify environment variables
- Add additional services

Edit `.devcontainer/docker-compose.yml` to:
- Change Redis configuration
- Add databases (PostgreSQL, MongoDB, etc.)
- Modify networking setup
