import * as V from "./vouches.js";
import * as A from "./admin.js";

// Handles /api/* (see run_worker_first in wrangler.jsonc). Everything else is served from /public.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const h = pathname === "/api/vouches" ? V : pathname === "/api/admin" ? A : null;
    const fn = h && (request.method === "GET" ? h.onRequestGet : request.method === "POST" ? h.onRequestPost : null);
    if (!fn) return new Response(JSON.stringify({ error: "not_found" }), { status: 404, headers: { "content-type": "application/json" } });
    return fn({ request, env });
  },
};
