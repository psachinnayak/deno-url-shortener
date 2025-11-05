import { startServer } from "./server.ts";
import { createRequestHandler } from "./server_impl.ts";
import { RedisDbAccess } from "./redis_db_access.ts";

const db = new RedisDbAccess();
const success = await db.initialize();

if (success) {
    const handler = createRequestHandler(db);
    startServer(handler);
} else {
    console.error("Failed to initialize database connection. Exiting...");
    Deno.exit(1);
}
