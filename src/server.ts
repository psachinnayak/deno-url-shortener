const PORT = parseInt(Deno.env.get("PORT") || "8000");
const HOSTNAME = Deno.env.get("HOSTNAME") || "0.0.0.0";

export function startServer(handler: (req: Request) => Promise<Response>): Deno.HttpServer {
    console.log(`Starting server on ${HOSTNAME}:${PORT}`);

    const server = Deno.serve({
        port: PORT,
        hostname: HOSTNAME,
        onListen: ({ hostname, port }) => {
            console.log(`Server running on http://${hostname}:${port}/`);
        },
    }, handler);

    return server;
}
