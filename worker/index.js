// Cloudflare Worker entry: /api/* is answered from site data, everything else is the built site.
import { handleApi } from "./api.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      const parts = url.pathname.slice(5).split("/").filter(Boolean).map(decodeURIComponent);
      return handleApi(request, env, parts);
    }
    return env.ASSETS.fetch(request);
  },
};
