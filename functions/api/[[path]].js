// Cloudflare Pages Function (used only if the site is deployed as a Pages project).
import { handleApi } from "../../worker/api.js";

export async function onRequest({ request, env, params }) {
  const parts = Array.isArray(params.path) ? params.path : [params.path].filter(Boolean);
  return handleApi(request, env, parts);
}
