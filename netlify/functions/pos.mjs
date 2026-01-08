import { getStore } from "@netlify/blobs";

const STORE_NAME = "cadastro-pos";
const KEY = "maquinas.json";

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export default async (req, context) => {
  const method = req.method.toUpperCase();

  // (Opcional) Proteção de escrita:
  // Se você criar a env var ADMIN_KEY no Netlify, será exigido o header X-Admin-Key em PUT/DELETE
  const adminKey = Netlify?.env?.get?.("ADMIN_KEY") || "";

  const store = getStore(STORE_NAME);

  if (method === "GET") {
    const data = await store.get(KEY, { type: "json", consistency: "strong" });
    return json(Array.isArray(data) ? data : []);
  }

  if (method === "PUT") {
    if (adminKey) {
      const provided = req.headers.get("X-Admin-Key") || "";
      if (provided !== adminKey) return json({ error: "unauthorized" }, 401);
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "invalid_json" }, 400);
    }
    if (!Array.isArray(body)) return json({ error: "expected_array" }, 400);

    await store.setJSON(KEY, body, { metadata: { updatedAt: Date.now() } });
    return json({ ok: true });
  }

  if (method === "DELETE") {
    if (adminKey) {
      const provided = req.headers.get("X-Admin-Key") || "";
      if (provided !== adminKey) return json({ error: "unauthorized" }, 401);
    }

    await store.delete(KEY);
    return json({ ok: true });
  }

  return json({ error: "method_not_allowed" }, 405, { Allow: "GET, PUT, DELETE" });
};
