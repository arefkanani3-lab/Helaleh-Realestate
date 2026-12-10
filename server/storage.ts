import { randomUUID } from "crypto";
import type { Property, Community, HomeCommunity, InsertHomeCommunity, GlobalSettings, UpdateGlobalSettings, InsertProperty, Article, InsertArticle, UpdateArticle, NearCompletionProject, InsertNearCompletionProject } from "@shared/schema";
import pool, { seedProperties, seedArticles, seedHomeCommunities, seedNearCompletionProjects } from "./db";

export interface IStorage {
  getProperties(): Promise<Property[]>;
  getFeaturedProperties(): Promise<Property[]>;
  getPropertyBySlug(slug: string): Promise<Property | undefined>;
  createProperty(data: InsertProperty): Promise<Property>;
  updateProperty(id: string, data: Partial<InsertProperty>): Promise<Property | undefined>;
  deleteProperty(id: string): Promise<boolean>;
  getCommunities(): Promise<Community[]>;
  getCommunityBySlug(slug: string): Promise<Community | undefined>;
  getHomeCommunities(): Promise<HomeCommunity[]>;
  createHomeCommunity(data: InsertHomeCommunity): Promise<HomeCommunity>;
  updateHomeCommunity(id: string, data: Partial<InsertHomeCommunity>): Promise<HomeCommunity | undefined>;
  deleteHomeCommunity(id: string): Promise<boolean>;
  getGlobalSettings(): Promise<GlobalSettings>;
  updateGlobalSettings(data: UpdateGlobalSettings): Promise<GlobalSettings>;
  getArticles(): Promise<Article[]>;
  createArticle(data: InsertArticle): Promise<Article>;
  updateArticle(id: number, data: UpdateArticle): Promise<Article | undefined>;
  deleteArticle(id: number): Promise<boolean>;
  getNearCompletionProjects(): Promise<NearCompletionProject[]>;
  createNearCompletionProject(data: InsertNearCompletionProject): Promise<NearCompletionProject>;
  updateNearCompletionProject(id: string, data: Partial<InsertNearCompletionProject>): Promise<NearCompletionProject | undefined>;
  deleteNearCompletionProject(id: string): Promise<boolean>;
}

function rowToProperty(row: any): Property {
  return {
    id: String(row.id),
    title: row.title,
    slug: row.slug,
    description: row.description,
    details: row.details || "",
    price: typeof row.price === "string" ? parseInt(row.price, 10) : Number(row.price),
    currency: row.currency || "AED",
    bedrooms: Number(row.bedrooms),
    bathrooms: Number(row.bathrooms),
    sqft: Number(row.sqft),
    handoverDate: row.handover_date,
    type: row.type,
    status: row.status,
    community: row.community,
    communitySlug: row.community_slug,
    address: row.address,
    images: Array.isArray(row.images) ? row.images : JSON.parse(row.images || "[]"),
    amenities: Array.isArray(row.amenities) ? row.amenities : JSON.parse(row.amenities || "[]"),
    floorPlan: row.floor_plan || undefined,
    paymentPlan: row.payment_plan || "",
    featured: Boolean(row.featured),
    isLuxe: Boolean(row.is_luxe),
  };
}

const communities: Community[] = [
  {
    id: "1",
    name: "Palm Jumeirah",
    slug: "palm-jumeirah",
    description: "The world's most iconic man-made island, Palm Jumeirah represents the pinnacle of Dubai's luxury real estate.",
    heroImage: "/images/community-palm.png",
    highlights: ["Private Beaches", "World-Class Dining", "5-Star Hotels", "Marina & Yacht Clubs", "Nakheel Mall"],
    avgPrice: 38000000,
    totalProperties: 24,
    roi: 7.2,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "35 min" },
      { name: "Atlantis The Royal", type: "Hotel & Dining", distance: "5 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 22000000, roi: 4.1 },
      { year: "2021", avgPrice: 26000000, roi: 5.3 },
      { year: "2022", avgPrice: 31000000, roi: 6.1 },
      { year: "2023", avgPrice: 35000000, roi: 6.8 },
      { year: "2024", avgPrice: 38000000, roi: 7.2 },
      { year: "2025", avgPrice: 42000000, roi: 7.8 },
    ],
  },
  {
    id: "2",
    name: "Dubai Hills Estate",
    slug: "dubai-hills-estate",
    description: "A master-planned community by Emaar, Dubai Hills Estate is a verdant oasis in the heart of the city.",
    heroImage: "/images/community-hills.png",
    highlights: ["Championship Golf Course", "Dubai Hills Mall", "Central Park", "International Schools"],
    avgPrice: 15000000,
    totalProperties: 42,
    roi: 8,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "25 min" },
      { name: "Dubai Hills Mall", type: "Shopping", distance: "5 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 8000000, roi: 5.2 },
      { year: "2021", avgPrice: 9500000, roi: 6.0 },
      { year: "2022", avgPrice: 11000000, roi: 7.1 },
      { year: "2023", avgPrice: 13000000, roi: 7.8 },
      { year: "2024", avgPrice: 15000000, roi: 8.5 },
      { year: "2025", avgPrice: 17000000, roi: 9.1 },
    ],
  },
  {
    id: "3",
    name: "Downtown Dubai",
    slug: "downtown-dubai",
    description: "The beating heart of Dubai, Downtown is home to Burj Khalifa and the iconic Dubai Fountain — unparalleled skyline dominance and branded residences at the city's epicentre.",
    heroImage: "https://images.unsplash.com/photo-1604999565976-8913ad2ddb7c?auto=format&fit=crop&q=80&w=1600",
    highlights: ["Burj Khalifa Views", "Dubai Mall", "Opera District", "Branded Residences", "Dubai Fountain"],
    avgPrice: 22000000,
    totalProperties: 32,
    roi: 6.5,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "20 min" },
      { name: "Dubai Mall", type: "Shopping", distance: "2 min" },
      { name: "Dubai Opera", type: "Entertainment", distance: "5 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 12000000, roi: 4.2 },
      { year: "2021", avgPrice: 14500000, roi: 4.9 },
      { year: "2022", avgPrice: 17000000, roi: 5.6 },
      { year: "2023", avgPrice: 19500000, roi: 6.1 },
      { year: "2024", avgPrice: 22000000, roi: 6.5 },
      { year: "2025", avgPrice: 25000000, roi: 7.0 },
    ],
  },
  {
    id: "4",
    name: "Emirates Hills",
    slug: "emirates-hills",
    description: "The Beverly Hills of the Middle East — sprawling golf-course estates with absolute privacy, designed for multi-generational wealth preservation among Dubai's most distinguished residents.",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
    highlights: ["Golf Course Estates", "Gated Community", "Elite Neighbours", "Custom Mansions", "Legacy Wealth"],
    avgPrice: 45000000,
    totalProperties: 12,
    roi: 5.8,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "30 min" },
      { name: "Emirates Golf Club", type: "Golf", distance: "3 min" },
      { name: "Dubai Marina Mall", type: "Shopping", distance: "15 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 25000000, roi: 3.5 },
      { year: "2021", avgPrice: 30000000, roi: 4.0 },
      { year: "2022", avgPrice: 36000000, roi: 4.6 },
      { year: "2023", avgPrice: 40000000, roi: 5.2 },
      { year: "2024", avgPrice: 45000000, roi: 5.8 },
      { year: "2025", avgPrice: 52000000, roi: 6.3 },
    ],
  },
  {
    id: "5",
    name: "Bluewaters Island",
    slug: "bluewaters-island",
    description: "A vibrant luxury island destination adjacent to JBR, home to Ain Dubai — the world's largest observation wheel — with direct beachfront access and the iconic Caesars Palace.",
    heroImage: "https://images.unsplash.com/photo-1551038247-3d935d1b8a5b?auto=format&fit=crop&q=80&w=1600",
    highlights: ["Ain Dubai", "Beachfront Access", "Caesars Palace", "Retail & Dining", "JBR Proximity"],
    avgPrice: 12000000,
    totalProperties: 15,
    roi: 7.0,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "30 min" },
      { name: "The Beach at JBR", type: "Beach", distance: "5 min" },
      { name: "Caesars Palace Dubai", type: "Hotel & Dining", distance: "2 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 7000000, roi: 4.8 },
      { year: "2021", avgPrice: 8200000, roi: 5.3 },
      { year: "2022", avgPrice: 9500000, roi: 5.9 },
      { year: "2023", avgPrice: 10800000, roi: 6.4 },
      { year: "2024", avgPrice: 12000000, roi: 7.0 },
      { year: "2025", avgPrice: 13500000, roi: 7.5 },
    ],
  },
  {
    id: "6",
    name: "Jumeirah Bay",
    slug: "jumeirah-bay",
    description: "Dubai's most exclusive island address — home to the Bulgari Resort and ultra-private mega-mansions for the global elite. Severe supply constraints ensure enduring scarcity premium.",
    heroImage: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=1600",
    highlights: ["Bulgari Resort", "Ultra-Private", "Custom Mansions", "Yacht Access", "Scarce Supply"],
    avgPrice: 85000000,
    totalProperties: 8,
    roi: 4.9,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "25 min" },
      { name: "Bulgari Resort & Spa", type: "Hotel & Dining", distance: "On-Island" },
      { name: "City Walk", type: "Shopping", distance: "15 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 48000000, roi: 2.9 },
      { year: "2021", avgPrice: 57000000, roi: 3.4 },
      { year: "2022", avgPrice: 66000000, roi: 3.9 },
      { year: "2023", avgPrice: 75000000, roi: 4.4 },
      { year: "2024", avgPrice: 85000000, roi: 4.9 },
      { year: "2025", avgPrice: 98000000, roi: 5.5 },
    ],
  },
  {
    id: "7",
    name: "Al Barari",
    slug: "al-barari",
    description: "The new paradigm of UHNW living. A secluded eco-paradise and hidden sanctuary of botanical lakes, offering ultra-private, nature-immersed luxury estates designed for multi-generational wealth preservation.",
    heroImage: "/al-barari.jpg",
    highlights: ["Botanical Gardens", "Private Lakes", "Ultra-Privacy", "Nature-Immersed Estates", "Forest Sanctuaries"],
    avgPrice: 18500000,
    totalProperties: 14,
    roi: 5.8,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "25 min" },
      { name: "Al Barari Farm Restaurant", type: "Dining", distance: "On-Site" },
      { name: "Dubai Hills Mall", type: "Shopping", distance: "15 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 12000000, roi: 5.5 },
      { year: "2021", avgPrice: 13500000, roi: 5.6 },
      { year: "2022", avgPrice: 15000000, roi: 5.6 },
      { year: "2023", avgPrice: 16500000, roi: 5.7 },
      { year: "2024", avgPrice: 18500000, roi: 5.8 },
      { year: "2025", avgPrice: 20500000, roi: 5.8 },
    ],
  },
];


let globalSettings: GlobalSettings = {
  whatsappNumber: "+971 50 203 8457",
  supportEmail: "info@helaleh.com",
  headquartersAddress: "Spain · Dubai, United Arab Emirates",
  metaPixelId: "",
  facebookMetaTag: "",
  googleTagId: "",
  googleTagManagerId: "",
  googleAnalyticsId: "",
  directorUsername: process.env.ADMIN_USERNAME || "helaleh",
  // Set ADMIN_PASSWORD in the environment; without it the admin panel stays locked.
  directorPassword: process.env.ADMIN_PASSWORD || randomUUID(),
};

function rowToHomeCommunity(row: any): HomeCommunity {
  return {
    id: String(row.id),
    title: row.title,
    tag: row.tag,
    propertyCount: row.property_count,
    imageUrl: row.image_url,
    isActive: Boolean(row.is_active),
    displayOrder: Number(row.display_order),
    description: row.description || "",
    avgPrice: row.avg_price ? Number(row.avg_price) : 0,
    roi: row.roi ? Number(row.roi) : 0,
    highlights: Array.isArray(row.highlights) ? row.highlights : (row.highlights ? JSON.parse(row.highlights) : []),
  };
}

function rowToArticle(row: any): Article {
  return {
    id: Number(row.id),
    slug: row.slug,
    title: row.title,
    category: row.category || "",
    date: row.date || "",
    image: row.image || "",
    excerpt: row.excerpt || "",
    metaTitle: row.meta_title || "",
    metaDesc: row.meta_desc || "",
    keywords: row.keywords || "",
    content: row.content || "",
    status: row.status || "OPTIMIZED",
  };
}

export class MemStorage implements IStorage {
  constructor() {
    seedProperties(pool).catch(console.error);
    seedArticles(pool).catch(console.error);
    seedHomeCommunities(pool).catch(console.error);
    seedNearCompletionProjects(pool).catch(console.error);
  }

  async getProperties(): Promise<Property[]> {
    const { rows } = await pool.query("SELECT * FROM properties ORDER BY created_at DESC");
    return rows.map(rowToProperty);
  }

  async getFeaturedProperties(): Promise<Property[]> {
    const { rows } = await pool.query("SELECT * FROM properties WHERE featured = true ORDER BY created_at DESC LIMIT 10");
    return rows.map(rowToProperty);
  }

  async getPropertyBySlug(slug: string): Promise<Property | undefined> {
    const { rows } = await pool.query("SELECT * FROM properties WHERE slug = $1 LIMIT 1", [slug]);
    return rows[0] ? rowToProperty(rows[0]) : undefined;
  }

  async createProperty(data: InsertProperty): Promise<Property> {
    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const { rows } = await pool.query(
      `INSERT INTO properties (title, slug, description, details, price, currency, bedrooms, bathrooms, sqft, handover_date, type, status, community, community_slug, address, images, amenities, floor_plan, payment_plan, featured, is_luxe)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17::jsonb,$18,$19,$20,$21)
       RETURNING *`,
      [
        data.title,
        slug,
        data.description || "",
        data.details || "",
        Math.round(Number(data.price)),
        data.currency || "AED",
        Number(data.bedrooms) || 0,
        Number(data.bathrooms) || 0,
        Number(data.sqft) || 0,
        data.handoverDate || "",
        data.type || "",
        data.status || "",
        data.community || "",
        data.communitySlug || "",
        data.address || "",
        JSON.stringify(data.images || []),
        JSON.stringify(data.amenities || []),
        data.floorPlan || null,
        String(data.paymentPlan ?? ""),
        data.featured ?? false,
        data.isLuxe ?? false,
      ]
    );
    return rowToProperty(rows[0]);
  }

  async updateProperty(id: string, data: Partial<InsertProperty>): Promise<Property | undefined> {
    const existing = await pool.query("SELECT * FROM properties WHERE id = $1 LIMIT 1", [id]);
    if (!existing.rows[0]) return undefined;
    const current = rowToProperty(existing.rows[0]);
    const slug = data.slug || data.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || current.slug;
    const { rows } = await pool.query(
      `UPDATE properties SET
        title=$1, slug=$2, description=$3, details=$4, price=$5, currency=$6,
        bedrooms=$7, bathrooms=$8, sqft=$9, handover_date=$10, type=$11,
        status=$12, community=$13, community_slug=$14, address=$15,
        images=$16::jsonb, amenities=$17::jsonb, floor_plan=$18, payment_plan=$19, featured=$20, is_luxe=$21
       WHERE id=$22 RETURNING *`,
      [
        data.title ?? current.title,
        slug,
        data.description ?? current.description,
        data.details ?? current.details,
        Math.round(Number(data.price ?? current.price)),
        data.currency ?? current.currency,
        Number(data.bedrooms ?? current.bedrooms),
        Number(data.bathrooms ?? current.bathrooms),
        Number(data.sqft ?? current.sqft),
        data.handoverDate ?? current.handoverDate,
        data.type ?? current.type,
        data.status ?? current.status,
        data.community ?? current.community,
        data.communitySlug ?? current.communitySlug,
        data.address ?? current.address,
        JSON.stringify(data.images ?? current.images),
        JSON.stringify(data.amenities ?? current.amenities),
        data.floorPlan ?? current.floorPlan ?? null,
        String(data.paymentPlan ?? (current as any).paymentPlan ?? ""),
        data.featured ?? current.featured,
        data.isLuxe ?? current.isLuxe ?? false,
        id,
      ]
    );
    return rowToProperty(rows[0]);
  }

  async deleteProperty(id: string): Promise<boolean> {
    const { rowCount } = await pool.query("DELETE FROM properties WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }

  async getCommunities(): Promise<Community[]> { return communities; }
  async getCommunityBySlug(slug: string): Promise<Community | undefined> { return communities.find((c) => c.slug === slug); }
  async getHomeCommunities(): Promise<HomeCommunity[]> {
    const { rows } = await pool.query("SELECT * FROM home_communities ORDER BY display_order ASC");
    return rows.map(rowToHomeCommunity);
  }

  async createHomeCommunity(data: InsertHomeCommunity): Promise<HomeCommunity> {
    const { rows } = await pool.query(
      `INSERT INTO home_communities (title, tag, property_count, image_url, is_active, display_order, description, avg_price, roi, highlights)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb)
       RETURNING *`,
      [
        data.title,
        data.tag ?? "",
        data.propertyCount ?? "",
        data.imageUrl ?? "",
        data.isActive ?? true,
        data.displayOrder ?? 0,
        data.description ?? "",
        data.avgPrice ?? 0,
        data.roi ?? 0,
        JSON.stringify(data.highlights ?? []),
      ]
    );
    return rowToHomeCommunity(rows[0]);
  }

  async updateHomeCommunity(id: string, data: Partial<InsertHomeCommunity>): Promise<HomeCommunity | undefined> {
    const existing = await pool.query("SELECT * FROM home_communities WHERE id = $1 LIMIT 1", [id]);
    if (existing.rows.length === 0) return undefined;
    const current = rowToHomeCommunity(existing.rows[0]);

    const updated = {
      title: data.title ?? current.title,
      tag: data.tag ?? current.tag,
      propertyCount: data.propertyCount ?? current.propertyCount,
      imageUrl: data.imageUrl ?? current.imageUrl,
      isActive: data.isActive ?? current.isActive,
      displayOrder: data.displayOrder ?? current.displayOrder,
      description: data.description ?? current.description,
      avgPrice: data.avgPrice ?? current.avgPrice,
      roi: data.roi ?? current.roi,
      highlights: data.highlights ?? current.highlights,
    };

    const { rows } = await pool.query(
      `UPDATE home_communities
       SET title=$1, tag=$2, property_count=$3, image_url=$4, is_active=$5, display_order=$6,
           description=$7, avg_price=$8, roi=$9, highlights=$10::jsonb
       WHERE id=$11
       RETURNING *`,
      [
        updated.title,
        updated.tag,
        updated.propertyCount,
        updated.imageUrl,
        updated.isActive,
        updated.displayOrder,
        updated.description,
        updated.avgPrice,
        updated.roi,
        JSON.stringify(updated.highlights),
        id,
      ]
    );
    return rowToHomeCommunity(rows[0]);
  }

  async deleteHomeCommunity(id: string): Promise<boolean> {
    const { rowCount } = await pool.query("DELETE FROM home_communities WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }
  async getGlobalSettings(): Promise<GlobalSettings> { return globalSettings; }
  async updateGlobalSettings(data: UpdateGlobalSettings): Promise<GlobalSettings> {
    globalSettings = { ...globalSettings, ...data };
    return globalSettings;
  }

  async getArticles(): Promise<Article[]> {
    const { rows } = await pool.query("SELECT * FROM articles ORDER BY id ASC");
    return rows.map(rowToArticle);
  }

  async createArticle(data: InsertArticle): Promise<Article> {
    const { rows } = await pool.query(
      `INSERT INTO articles (slug, title, category, date, image, excerpt, meta_title, meta_desc, keywords, content, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [
        data.slug,
        data.title,
        data.category || "",
        data.date || "",
        data.image || "",
        data.excerpt || "",
        data.metaTitle || "",
        data.metaDesc || "",
        data.keywords || "",
        data.content || "",
        data.status || "DRAFT",
      ]
    );
    return rowToArticle(rows[0]);
  }

  async updateArticle(id: number, data: UpdateArticle): Promise<Article | undefined> {
    const existing = await pool.query("SELECT * FROM articles WHERE id = $1 LIMIT 1", [id]);
    if (!existing.rows[0]) return undefined;
    const current = rowToArticle(existing.rows[0]);
    const { rows } = await pool.query(
      `UPDATE articles SET
        slug = $1, title = $2, category = $3, date = $4, image = $5,
        excerpt = $6, meta_title = $7, meta_desc = $8, keywords = $9,
        content = $10, status = $11
       WHERE id = $12 RETURNING *`,
      [
        data.slug ?? current.slug,
        data.title ?? current.title,
        data.category ?? current.category,
        data.date ?? current.date,
        data.image ?? current.image,
        data.excerpt ?? current.excerpt,
        data.metaTitle ?? current.metaTitle,
        data.metaDesc ?? current.metaDesc,
        data.keywords ?? current.keywords,
        data.content ?? current.content,
        data.status ?? current.status,
        id,
      ]
    );
    return rowToArticle(rows[0]);
  }

  async deleteArticle(id: number): Promise<boolean> {
    const { rowCount } = await pool.query("DELETE FROM articles WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }

  async getNearCompletionProjects(): Promise<NearCompletionProject[]> {
    const { rows } = await pool.query("SELECT * FROM near_completion_projects ORDER BY id ASC");
    return rows.map((r) => ({
      id: String(r.id),
      title: r.title,
      developer: r.developer,
      location: r.location,
      image: r.image,
      handover: r.handover,
      progress: Number(r.progress),
      entryPrice: r.entry_price,
    }));
  }

  async createNearCompletionProject(data: InsertNearCompletionProject): Promise<NearCompletionProject> {
    const { rows } = await pool.query(
      `INSERT INTO near_completion_projects (title, developer, location, image, handover, progress, entry_price)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [data.title, data.developer, data.location, data.image, data.handover, data.progress, data.entryPrice]
    );
    const r = rows[0];
    return { id: String(r.id), title: r.title, developer: r.developer, location: r.location, image: r.image, handover: r.handover, progress: Number(r.progress), entryPrice: r.entry_price };
  }

  async updateNearCompletionProject(id: string, data: Partial<InsertNearCompletionProject>): Promise<NearCompletionProject | undefined> {
    const ex = await pool.query("SELECT * FROM near_completion_projects WHERE id = $1 LIMIT 1", [id]);
    if (!ex.rows[0]) return undefined;
    const c = ex.rows[0];
    const { rows } = await pool.query(
      `UPDATE near_completion_projects
       SET title=$1, developer=$2, location=$3, image=$4, handover=$5, progress=$6, entry_price=$7
       WHERE id=$8 RETURNING *`,
      [
        data.title ?? c.title,
        data.developer ?? c.developer,
        data.location ?? c.location,
        data.image ?? c.image,
        data.handover ?? c.handover,
        data.progress ?? Number(c.progress),
        data.entryPrice ?? c.entry_price,
        id,
      ]
    );
    const r = rows[0];
    return { id: String(r.id), title: r.title, developer: r.developer, location: r.location, image: r.image, handover: r.handover, progress: Number(r.progress), entryPrice: r.entry_price };
  }

  async deleteNearCompletionProject(id: string): Promise<boolean> {
    const { rowCount } = await pool.query("DELETE FROM near_completion_projects WHERE id = $1", [id]);
    return (rowCount ?? 0) > 0;
  }
}

export const storage = new MemStorage();
