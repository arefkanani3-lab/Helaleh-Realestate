import { z } from "zod";
import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  numeric,
  jsonb,
  bigint,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

// ── Drizzle table definitions (schema source of truth for publish-time diffs) ──

export const articlesTable = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull().default(""),
  category: text("category").notNull().default(""),
  date: text("date").notNull().default(""),
  image: text("image").notNull().default(""),
  metaTitle: text("meta_title").notNull().default(""),
  metaDesc: text("meta_desc").notNull().default(""),
  content: text("content").notNull().default(""),
  status: text("status").notNull().default("OPTIMIZED"),
  excerpt: text("excerpt").notNull().default(""),
  keywords: text("keywords").notNull().default(""),
}, (t) => [unique("articles_slug_key").on(t.slug)]);

export const homeCommunityTable = pgTable("home_communities", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default(""),
  tag: text("tag").notNull().default(""),
  propertyCount: text("property_count").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  isActive: boolean("is_active").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
  description: text("description").notNull().default(""),
  avgPrice: numeric("avg_price").notNull().default("0"),
  roi: numeric("roi").notNull().default("0"),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
});

export const nearCompletionProjectsTable = pgTable("near_completion_projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default(""),
  developer: text("developer").notNull().default(""),
  location: text("location").notNull().default(""),
  image: text("image").notNull().default(""),
  handover: text("handover").notNull().default(""),
  progress: integer("progress").notNull().default(0),
  entryPrice: text("entry_price").notNull().default(""),
});

export const propertiesTable = pgTable("properties", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique("properties_slug_key"),
  description: text("description").notNull().default(""),
  price: bigint("price", { mode: "number" }).notNull().default(0),
  currency: text("currency").notNull().default("AED"),
  bedrooms: integer("bedrooms").notNull().default(0),
  bathrooms: integer("bathrooms").notNull().default(0),
  sqft: integer("sqft").notNull().default(0),
  handoverDate: text("handover_date").notNull().default(""),
  type: text("type").notNull().default(""),
  status: text("status").notNull().default(""),
  community: text("community").notNull().default(""),
  communitySlug: text("community_slug").notNull().default(""),
  address: text("address").notNull().default(""),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  amenities: jsonb("amenities").$type<string[]>().notNull().default([]),
  floorPlan: text("floor_plan"),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  details: text("details").default(""),
  paymentPlan: text("payment_plan").default(""),
  isLuxe: boolean("is_luxe").default(false),
});

// ── Zod validation schemas (used by API routes and frontend) ──

export const propertySchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  currency: z.string().default("AED"),
  bedrooms: z.number(),
  bathrooms: z.number(),
  sqft: z.number(),
  handoverDate: z.string(),
  type: z.string(),
  status: z.string(),
  community: z.string(),
  communitySlug: z.string(),
  address: z.string(),
  details: z.string(),
  images: z.array(z.string()),
  amenities: z.array(z.string()),
  floorPlan: z.string().optional(),
  paymentPlan: z.string().optional().default(""),
  featured: z.boolean().default(false),
  isLuxe: z.boolean().default(false),
});

export const insertPropertySchema = propertySchema.omit({ id: true });

export const communitySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  heroImage: z.string(),
  highlights: z.array(z.string()),
  avgPrice: z.number(),
  totalProperties: z.number(),
  roi: z.number(),
  nearbyAmenities: z.array(z.object({
    name: z.string(),
    type: z.string(),
    distance: z.string(),
  })),
  marketTrends: z.array(z.object({
    year: z.string(),
    avgPrice: z.number(),
    roi: z.number(),
  })),
});

export const homeCommunitySchema = z.object({
  id: z.string(),
  title: z.string(),
  tag: z.string(),
  propertyCount: z.string(),
  imageUrl: z.string(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().default(0),
  description: z.string().optional().default(""),
  avgPrice: z.number().optional().default(0),
  roi: z.number().optional().default(0),
  highlights: z.array(z.string()).optional().default([]),
});

export const insertHomeCommunitySchema = homeCommunitySchema.omit({ id: true });

export const globalSettingsSchema = z.object({
  whatsappNumber: z.string(),
  supportEmail: z.string(),
  headquartersAddress: z.string(),
  metaPixelId: z.string(),
  facebookMetaTag: z.string(),
  googleTagId: z.string(),
  googleTagManagerId: z.string(),
  googleAnalyticsId: z.string(),
  directorUsername: z.string(),
  directorPassword: z.string(),
});

export const updateGlobalSettingsSchema = globalSettingsSchema.partial();

export type Property = z.infer<typeof propertySchema>;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Community = z.infer<typeof communitySchema>;
export type HomeCommunity = z.infer<typeof homeCommunitySchema>;
export type InsertHomeCommunity = z.infer<typeof insertHomeCommunitySchema>;
export type GlobalSettings = z.infer<typeof globalSettingsSchema>;
export type UpdateGlobalSettings = z.infer<typeof updateGlobalSettingsSchema>;

export const articleSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  category: z.string().default(""),
  date: z.string().default(""),
  image: z.string().default(""),
  excerpt: z.string().default(""),
  metaTitle: z.string().default(""),
  metaDesc: z.string().default(""),
  keywords: z.string().default(""),
  content: z.string().default(""),
  status: z.string().default("OPTIMIZED"),
});

export const updateArticleSchema = articleSchema.omit({ id: true }).partial();
export const insertArticleSchema = articleSchema.omit({ id: true });

export type Article = z.infer<typeof articleSchema>;
export type UpdateArticle = z.infer<typeof updateArticleSchema>;
export type InsertArticle = z.infer<typeof insertArticleSchema>;

export const nearCompletionProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  developer: z.string(),
  location: z.string(),
  image: z.string(),
  handover: z.string(),
  progress: z.number(),
  entryPrice: z.string(),
});

export const insertNearCompletionProjectSchema = nearCompletionProjectSchema.omit({ id: true });

export type NearCompletionProject = z.infer<typeof nearCompletionProjectSchema>;
export type InsertNearCompletionProject = z.infer<typeof insertNearCompletionProjectSchema>;

export type InsertUser = { username: string; password: string };
export type User = { id: string; username: string; password: string };
