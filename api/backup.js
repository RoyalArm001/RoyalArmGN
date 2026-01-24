export async function onRequest({ request, env }) {
  // Cloudflare KV binding name: FT_BACKUP

  if (request.method === "POST") {
    const body = await request.text();
    if (!body) {
      return new Response("Empty", { status: 400 });
    }

    await env.FT_BACKUP.put("latest", body);
    await env.FT_BACKUP.put("updatedAt", new Date().toISOString());

    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  if (request.method === "GET") {
    const data = await env.FT_BACKUP.get("latest");
    if (!data) {
      return new Response("Not found", { status: 404 });
    }
    return new Response(data, {
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response("Method not allowed", { status: 405 });
}
