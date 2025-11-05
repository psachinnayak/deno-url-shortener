# Deno URL Shortener

A URL shortener service built with Deno 2.x and Redis.

## Prerequisites

- **Deno 2.x** - Install from [deno.land](https://deno.land/)
- **Redis** - Running on 127.0.0.1:6379 (configurable via environment variables)

## Running Locally

### Using VS Code Devcontainer (Recommended for Development)

The easiest way to get started! This project includes a complete VS Code devcontainer with Deno and Redis pre-configured.

**Prerequisites:**
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [VS Code](https://code.visualstudio.com/) with [Remote - Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension

**Steps:**
1. Open this project in VS Code
2. Press `F1` and select **"Remote-Containers: Reopen in Container"**
3. Wait for the container to build (first time only)
4. Run `deno task start` in the integrated terminal

That's it! Redis and all dependencies are automatically configured. See [.devcontainer/README.md](.devcontainer/README.md) for more details.

### Using Deno directly

```bash
# Run with default settings
deno task start

# Or run with explicit permissions
deno run --allow-net --allow-env src/app.ts
```

### Using Docker

```bash
# Build the Docker image
docker build -t url-shortener .

# Run with Docker (requires Redis accessible from container)
docker run -p 8000:8000 \
  -e REDIS_HOST=host.docker.internal \
  -e REDIS_PORT=6379 \
  url-shortener
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8000` | Server port |
| `HOSTNAME` | `0.0.0.0` | Server hostname |
| `REDIS_HOST` | `127.0.0.1` | Redis hostname |
| `REDIS_PORT` | `6379` | Redis port |
| `BASE_URL` | `http://localhost:8000` | Base URL for shortened links |

## API Usage

### Shorten a URL

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"url":"https://blog.sachinnayak.info"}' \
  http://localhost:8000/shorten
```

**Response:**
```json
{
  "shortUrl": "http://localhost:8000/abc123"
}
```

### Access a shortened URL

Simply visit the shortened URL in your browser or:

```bash
curl http://localhost:8000/abc123
```

This will redirect to the original URL after a 10-second delay.

## Architecture

- **Modern Deno 2.x APIs** - Uses `Deno.serve()` with native Request/Response objects
- **Redis Backend** - Stores URL mappings using the `@db/redis` client
- **TypeScript** - Fully typed codebase
- **VS Code Devcontainer** - Complete development environment with debugging support
- **Docker Support** - Production-ready containerization

## Upgrade Notes

This project has been upgraded from Deno std@0.54.0 to Deno 2.5:
- Migrated from deprecated HTTP server API to modern `Deno.serve()`
- Updated Redis client from `denopkg.com/keroxp/deno-redis` to `@db/redis`
- Replaced async iterator pattern with handler function pattern
- Added environment variable configuration
- Added Docker support with production-ready Dockerfile
- Added VS Code devcontainer for easy development setup

## Disclaimer

This is a simple and **insecure** URL shortener built for learning purposes.

**DO NOT** use this in production without significant security improvements. 

