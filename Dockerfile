FROM denoland/deno:2.1.4

# Set working directory
WORKDIR /app

# Copy dependency files first for better caching
COPY deno.json .

# Copy source code
COPY src/ ./src/

# Cache dependencies
RUN deno install --entrypoint src/app.ts

# Expose port
EXPOSE 8000

# Set default environment variables
ENV PORT=8000
ENV HOSTNAME=0.0.0.0
ENV REDIS_HOST=127.0.0.1
ENV REDIS_PORT=6379

# Run the application
CMD ["run", "--allow-net", "--allow-env", "src/app.ts"]
