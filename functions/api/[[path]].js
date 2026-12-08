// Cloudflare Pages Function: serves the site's /api/* routes without the Express server.
// Site content (properties, communities, articles, settings) lives in functions/_data/site-data.json.
// To change listings or contact details, edit that file and push to GitHub.
import data from "../_data/site-data.json";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const notFound = (what) => json({ message: `${what} not found` }, 404);

export async function onRequest(context) {
  const { request, env, params } = context;
  const parts = Array.isArray(params.path) ? params.path : [params.path].filter(Boolean);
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
