export async function readBody(req: Request) {
    const contentType = req.headers.get("content-type")?.toLowerCase();

    try {
        if (contentType?.includes("application/json")) {
            const body = await req.text();
            console.log(`The body is ${body}`);

            if (body && body.trim().startsWith("{")) {
                console.debug(`About to parse body ${body}`);
                return JSON.parse(body);
            }
        }
    } catch (error) {
        console.error("Error parsing request body:", error);
    }

    return null;
}

export function notFound(): Response {
    return new Response("Not Found", { status: 404 });
}

export function jsonResponse(data: unknown, status = 200): Response {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            "content-type": "application/json",
        },
    });
}

export function redirect(url: string, status = 302): Response {
    return new Response(null, {
        status,
        headers: {
            "Location": url,
        },
    });
}