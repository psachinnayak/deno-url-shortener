import { connect, type Redis } from "@db/redis";

let redisConnection: Redis;

export interface IDbAccess {
    initialize: () => Promise<boolean>;
    getLongUrlForShortId: (shortId: string) => Promise<string | null>;
    existsShortId: (shortId: string) => Promise<boolean>;
    saveShortUrl: (longUrl: string, shortId: string) => Promise<boolean>;
}

export class RedisDbAccess implements IDbAccess {
    async initialize() {
        const redisConnectionDetails = {
            hostname: Deno.env.get("REDIS_HOST") || "127.0.0.1",
            port: parseInt(Deno.env.get("REDIS_PORT") || "6379"),
        };

        try {
            redisConnection = await connect(redisConnectionDetails);
            const pong = await redisConnection.ping();
            console.debug(`${pong} got from redis`);
            return pong === "PONG";
        } catch (error) {
            console.error("Failed to connect to Redis:", error);
            return false;
        }
    }

    async getLongUrlForShortId(shortId: string) {
        const str = await redisConnection.get(`shortid.${shortId}`);
        return str;
    }

    async existsShortId(shortId: string) {
        const isExists = await redisConnection.exists("shortid." + shortId);
        console.debug(`isExists ${shortId} ${isExists}`);
        return isExists !== 0;
    }

    async saveShortUrl(longUrl: string, shortId: string) {
        await redisConnection.set(`shortid.${shortId}`, longUrl);
        return true;
    }
}
