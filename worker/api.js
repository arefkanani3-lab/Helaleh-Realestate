// Serves the site's /api/* routes on Cloudflare without the Express server.
// Site content (properties, communities, articles, settings) lives in functions/_data/site-data.json.
// To change listings or contact details, edit that file and push to GitHub.
import data from "../functions/_data/site-data.json";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });


// Exchange rates (EUR base) from the European Central Bank via Frankfurter.
// AED is pegged to USD at 3.6725. Cached for 12 hours at Cloudflare's edge.
const AED_PER_USD = 3.6725;
async function getFx(request) {
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(new URL("/api/fx", request.url).toString());
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }
  const sources = [
    "https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD",
    "https://api.frankfurter.app/latest?from=EUR&to=USD",
  ];
  for (const url of sources) {
    try {
      const r = await fetch(url, { headers: { Accept: "application/json" } });
      if (!r.ok) continue;
      const d = await r.json();
      const usd = d && d.rates && Number(d.rates.USD);
      if (!usd) continue;
      const res = new Response(
        JSON.stringify({ base: "EUR", date: d.date, rates: { EUR: 1, USD: usd, AED: +(usd * AED_PER_USD).toFixed(4) } }),
        { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=43200" } },
      );
      if (cache) await cache.put(cacheKey, res.clone());
      return res;
    } catch { /* try next source */ }
  }
  return json({ base: "EUR", rates: null }, 503);
}

const notFound = (what) => json({ message: `${what} not found` }, 404);

export async function handleApi(request, env, parts) {
  const [resource, sub] = parts;
  const method = request.method.toUpperCase();

  if (method === "GET") {
    switch (resource) {
      case "properties":
        if (!sub) return json(data.properties);
        if (sub === "featured") return json(data.properties.filter((p) => p.featured).slice(0, 10));
        return data.properties.find((p) => p.slug === sub) ? json(data.properties.find((p) => p.slug === sub)) : notFound("Property");
      case "communities":
        if (!sub) return json(data.communities);
        return data.communities.find((c) => c.slug === sub) ? json(data.communities.find((c) => c.slug === sub)) : notFound("Community");
      case "home-communities":
        return json(data["home-communities"]);
      case "articles":
        return json(data.articles);
      case "near-completion-projects":
        return json(data["near-completion-projects"]);
      case "global-settings":
        return json(data["global-settings"]);
      case "fx":
        return getFx(request);
      case "system-health":
        return json({ status: "ok", platform: "cloudflare-pages" });
    }
    return notFound("Route");
  }

  // Contact form: same behaviour as the original Express route (Web3Forms)
  if (method === "POST" && resource === "contact") {
    let body = {};
    try { body = await request.json(); } catch { /* empty body */ }
    const { name, contactMethod, goal, phone, email } = body || {};
    if (!name || !contactMethod || !goal) {
      return json({ ok: false, error: "Missing required fields." }, 400);
    }
    const key = env.WEB3FORMS_KEY;
    if (!key) {
      console.log("[Contact] No WEB3FORMS_KEY set. Submission received:", { name, contactMethod, goal, phone, email });
      return json({ ok: true, fallback: true });
    }
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `New Private Consultation Request — ${name}`,
          from_name: "Helaleh Real Estate Website",
          name,
          contact_method: contactMethod,
          goal,
          phone: phone || "Not provided",
          email: email || "Not provided",
          botcheck: "",
        }),
      });
      const out = await res.json();
      if (out.success) return json({ ok: true });
      console.error("[Contact] Web3Forms error:", out.message);
      return json({ ok: false, error: "Email service error. Please try again." }, 502);
    } catch (err) {
      console.error("[Contact] Fetch error:", err);
      return json({ ok: false, error: "Server error. Please try again." }, 500);
    }
  }

  // Admin writes need the original server + database
  return json({ ok: false, error: "Editing is not available on this hosting. Update functions/_data/site-data.json instead." }, 501);
}
