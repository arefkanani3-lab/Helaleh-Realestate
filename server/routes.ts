import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertHomeCommunitySchema, updateGlobalSettingsSchema, insertPropertySchema, updateArticleSchema, insertArticleSchema, insertNearCompletionProjectSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";
import express from "express";
import os from "os";

const uploadsDir = path.resolve("./uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, _file, cb) => {
      const propertyId = (req.body.propertyId || req.query.propertyId || "general").toString();
      const targetDir = path.join(uploadsDir, "properties", propertyId);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      cb(null, targetDir);
    },
    filename: (_req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    },
  }),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|avif/i;
    if (allowed.test(path.extname(file.originalname)) && allowed.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Property webhook removed (it pointed to the previous owner's automation server).
// To notify an automation tool when a property is added, set PROPERTY_WEBHOOK_URL.
function triggerPropertyWebhook(property: {
  title: string;
  price: number;
  community: string;
  bedrooms: number;
  images: string[];
}) {
  const url = process.env.PROPERTY_WEBHOOK_URL;
  if (!url) return;
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: property.title,
      price: String(property.price),
      location: property.community,
      bedrooms: String(property.bedrooms),
      mainImage: property.images?.[0] || "",
    }),
  }).catch(() => {});
}

function getDiskStats() {
  try {
    const output = require("child_process").execSync("df -k .", { encoding: "utf8" }).trim().split("\n")[1];
    const parts = output.split(/\s+/);
    const totalKb = Number(parts[1]);
    const usedKb = Number(parts[2]);
    const availKb = Number(parts[3]);
    return {
      totalBytes: totalKb * 1024,
      usedBytes: usedKb * 1024,
      freeBytes: availKb * 1024,
      usedPercent: totalKb > 0 ? Math.round((usedKb / totalKb) * 100) : 0,
    };
  } catch {
    return null;
  }
}

function escapeCsv(value: unknown) {
  const stringValue = value == null ? "" : String(value);
  return `"${stringValue.replace(/"/g, '""')}"`;
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.use("/uploads", express.static(uploadsDir));

  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const relative = path.relative(uploadsDir, req.file.path).split(path.sep).join("/");
    res.json({ url: `/uploads/${relative}` });
  });

  app.get("/api/properties", async (_req, res) => { res.json(await storage.getProperties()); });

  app.post("/api/properties", async (req, res) => {
    const result = insertPropertySchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const property = await storage.createProperty(result.data);
    void triggerPropertyWebhook(property);
    res.status(201).json(property);
  });

  app.put("/api/properties/:id", async (req, res) => {
    const result = insertPropertySchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const property = await storage.updateProperty(req.params.id, result.data);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json(property);
  });

  app.delete("/api/properties/:id", async (req, res) => {
    const property = (await storage.getProperties()).find((item) => item.id === req.params.id);
    if (property) {
      const propertyDir = path.join(uploadsDir, "properties", String(property.id));
      fs.rmSync(propertyDir, { recursive: true, force: true });
    }
    const deleted = await storage.deleteProperty(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Property not found" });
    res.status(204).send();
  });

  app.get("/api/properties/featured", async (_req, res) => { res.json(await storage.getFeaturedProperties()); });

  app.get("/api/properties/:slug", async (req, res) => {
    const property = await storage.getPropertyBySlug(req.params.slug);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.json(property);
  });

  app.get("/api/communities", async (_req, res) => { res.json(await storage.getCommunities()); });
  app.get("/api/communities/:slug", async (req, res) => {
    const community = await storage.getCommunityBySlug(req.params.slug);
    if (!community) return res.status(404).json({ message: "Community not found" });
    res.json(community);
  });

  app.get("/api/home-communities", async (_req, res) => { res.json(await storage.getHomeCommunities()); });
  app.post("/api/home-communities", async (req, res) => {
    const result = insertHomeCommunitySchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    res.status(201).json(await storage.createHomeCommunity(result.data));
  });
  app.put("/api/home-communities/:id", async (req, res) => {
    const result = insertHomeCommunitySchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const community = await storage.updateHomeCommunity(req.params.id, result.data);
    if (!community) return res.status(404).json({ message: "Community not found" });
    res.json(community);
  });
  app.delete("/api/home-communities/:id", async (req, res) => {
    const deleted = await storage.deleteHomeCommunity(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Community not found" });
    res.status(204).send();
  });

  app.get("/api/articles", async (_req, res) => { res.json(await storage.getArticles()); });
  app.post("/api/articles", async (req, res) => {
    const result = insertArticleSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const article = await storage.createArticle(result.data);
    res.status(201).json(article);
  });
  app.put("/api/articles/:id", async (req, res) => {
    const result = updateArticleSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const article = await storage.updateArticle(Number(req.params.id), result.data);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  });
  app.delete("/api/articles/:id", async (req, res) => {
    const deleted = await storage.deleteArticle(Number(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Article not found" });
    res.status(204).send();
  });

  app.get("/api/near-completion-projects", async (_req, res) => { res.json(await storage.getNearCompletionProjects()); });
  app.post("/api/near-completion-projects", async (req, res) => {
    const result = insertNearCompletionProjectSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    res.status(201).json(await storage.createNearCompletionProject(result.data));
  });
  app.put("/api/near-completion-projects/:id", async (req, res) => {
    const result = insertNearCompletionProjectSchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    const project = await storage.updateNearCompletionProject(req.params.id, result.data);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  });
  app.delete("/api/near-completion-projects/:id", async (req, res) => {
    const deleted = await storage.deleteNearCompletionProject(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Project not found" });
    res.status(204).send();
  });

  // Exchange rates (EUR base, ECB via Frankfurter). AED is pegged to USD at 3.6725.
  let fxCache: { at: number; body: any } | null = null;
  app.get("/api/fx", async (_req, res) => {
    if (fxCache && Date.now() - fxCache.at < 12 * 3600 * 1000) return res.json(fxCache.body);
    for (const url of ["https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD", "https://api.frankfurter.app/latest?from=EUR&to=USD"]) {
      try {
        const r = await fetch(url);
        if (!r.ok) continue;
        const d: any = await r.json();
        const usd = Number(d?.rates?.USD);
        if (!usd) continue;
        const body = { base: "EUR", date: d.date, rates: { EUR: 1, USD: usd, AED: +(usd * 3.6725).toFixed(4) } };
        fxCache = { at: Date.now(), body };
        return res.json(body);
      } catch {}
    }
    res.status(503).json({ base: "EUR", rates: null });
  });

  app.get("/api/global-settings", async (_req, res) => { res.json(await storage.getGlobalSettings()); });
  app.put("/api/global-settings", async (req, res) => {
    const result = updateGlobalSettingsSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Invalid data", errors: result.error.errors });
    res.json(await storage.updateGlobalSettings(result.data));
  });

  app.get("/api/system-health", (_req, res) => {
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;
    const disk = getDiskStats();
    res.json({
      memory: {
        totalBytes: totalMem,
        usedBytes: usedMem,
        freeBytes: freeMem,
        usedPercent: Math.round((usedMem / totalMem) * 100),
      },
      cpu: {
        loadAverage: os.loadavg(),
        cpus: os.cpus().length,
      },
      disk,
    });
  });

  app.get("/api/admin/export-properties", async (_req, res) => {
    const properties = await storage.getProperties();
    const header = ["Title", "Price", "Location", "Community", "Bedrooms", "Description", "Image URLs"];
    const rows = properties.map((property) => [
      property.title,
      property.price,
      property.address,
      property.community,
      property.bedrooms,
      property.details,
      (property.images || []).join(" | "),
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="helaleh-properties-backup.csv"`);
    res.send(csv);
  });

  // ── Contact form submission ────────────────────────────────────────────────
  app.post("/api/contact", async (req, res) => {
    const { name, contactMethod, goal, phone, email } = req.body || {};

    if (!name || !contactMethod || !goal) {
      return res.status(400).json({ ok: false, error: "Missing required fields." });
    }

    const key = process.env.WEB3FORMS_KEY;

    if (!key) {
      // No key configured — log the lead and acknowledge gracefully
      console.log("[Contact] No WEB3FORMS_KEY set. Submission received:", { name, contactMethod, goal, phone, email });
      return res.json({ ok: true, fallback: true });
    }

    try {
      const payload = {
        access_key: key,
        subject: `New Private Consultation Request — ${name}`,
        from_name: "Helaleh Real Estate Website",
        to_email: "info@helaleh.com",
        name,
        contact_method: contactMethod,
        goal,
        phone: phone || "Not provided",
        email: email || "Not provided",
        botcheck: "",
      };

      const w3res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await w3res.json() as { success?: boolean; message?: string };

      if (data.success) {
        return res.json({ ok: true });
      } else {
        console.error("[Contact] Web3Forms error:", data.message);
        return res.status(502).json({ ok: false, error: "Email service error. Please try again." });
      }
    } catch (err) {
      console.error("[Contact] Fetch error:", err);
      return res.status(500).json({ ok: false, error: "Server error. Please try again." });
    }
  });

  return httpServer;
}
