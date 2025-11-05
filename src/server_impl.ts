import { jsonResponse, notFound, readBody, redirect } from "./helpers.ts";
import type { IDbAccess } from "./redis_db_access.ts";
import ShortUniqueId from "short-unique-id";

export function createRequestHandler(db: IDbAccess) {
    return async (req: Request): Promise<Response> => {
        const url = new URL(req.url);
        let pathname = url.pathname;

        console.log(`URL being called is ${pathname}. Headers sent are ${req.headers.get("Content-type")}`);

        // Remove leading slash
        if (pathname.startsWith("/")) {
            pathname = pathname.slice(1);
        }

        const pathLower = pathname.toLowerCase();

        // Route: /myblog - hardcoded redirect
        if (pathLower === "myblog") {
            return redirect("https://blog.sachinnayak.info");
        }

        // Route: /shorten - URL shortening API
        if (pathLower === "shorten") {
            if (req.method === "POST") {
                const body = await readBody(req);
                console.debug(`Shorten api called. With Body as ${body} (${body?.url})`);

                if (body && body.url) {
                    console.debug(`API called. About to shorten the url ${body.url}`);

                    let shortId: string | null = null;
                    for (let retry = 3; retry > 0; retry--) {
                        const uid = new ShortUniqueId({ length: 6 });
                        shortId = uid.rnd();
                        console.debug(`ShortId generated is ${shortId}`);

                        const isExists = await db.existsShortId(shortId);
                        if (!isExists) {
                            console.log(
                                `ShortId ${shortId} does not exist in the DB. Trial number (${retry}). ${isExists}`,
                            );
                            break;
                        } else {
                            console.debug(`ShortId ${shortId} exists in the DB. Trial number (${retry}). ${isExists}`);
                            shortId = null;
                        }
                    }

                    console.debug(`Generated shortId ${shortId} for long url`);

                    if (shortId) {
                        await db.saveShortUrl(body.url, shortId);
                        const baseUrl = Deno.env.get("BASE_URL") || `http://localhost:8000`;
                        return jsonResponse({ shortUrl: `${baseUrl}/${shortId}` }, 201);
                    } else {
                        return jsonResponse({
                            code: 0,
                            error_message: "Unexpected Server Error. Please retry",
                        }, 500);
                    }
                } else {
                    const errorMsg = body
                        ? "Bad Request. Unexpected Content Type or Content."
                        : "Required Parameter 'url' not in request body";
                    return new Response(errorMsg, { status: 400 });
                }
            }

            return new Response("Method Not Allowed", { status: 405 });
        }

        // Default route: Short ID lookup and redirect
        if (pathname && pathname.length > 0) {
            const exists = await db.existsShortId(pathname);
            if (exists) {
                const longUrl = await db.getLongUrlForShortId(pathname);
                if (longUrl) {
                    return new Response(
                        `<html><head><script>setTimeout(()=>{window.location.href='${longUrl}';}, 10000)</script></head><body>Redirecting you to ${longUrl} in less than 10 seconds. This URL shortener was written by Sachin Nayak. Do drop by (<a href="https://blog.sachinnayak.info/">https://blog.sachinnayak.info/</a>)</body></html>`,
                        {
                            status: 200,
                            headers: { "content-type": "text/html" },
                        },
                    );
                }
            }
        }

        return notFound();
    };
}