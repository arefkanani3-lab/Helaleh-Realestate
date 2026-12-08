CREATE TABLE "articles" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"category" text DEFAULT '' NOT NULL,
	"date" text DEFAULT '' NOT NULL,
	"image" text DEFAULT '' NOT NULL,
	"meta_title" text DEFAULT '' NOT NULL,
	"meta_desc" text DEFAULT '' NOT NULL,
	"content" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'OPTIMIZED' NOT NULL,
	"excerpt" text DEFAULT '' NOT NULL,
	"keywords" text DEFAULT '' NOT NULL,
	CONSTRAINT "articles_slug_key" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "home_communities" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"tag" text DEFAULT '' NOT NULL,
	"property_count" text DEFAULT '' NOT NULL,
	"image_url" text DEFAULT '' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"avg_price" numeric DEFAULT '0' NOT NULL,
	"roi" numeric DEFAULT '0' NOT NULL,
	"highlights" jsonb DEFAULT '[]'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "near_completion_projects" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text DEFAULT '' NOT NULL,
	"developer" text DEFAULT '' NOT NULL,
	"location" text DEFAULT '' NOT NULL,
	"image" text DEFAULT '' NOT NULL,
	"handover" text DEFAULT '' NOT NULL,
	"progress" integer DEFAULT 0 NOT NULL,
	"entry_price" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"price" bigint DEFAULT 0 NOT NULL,
	"currency" text DEFAULT 'AED' NOT NULL,
	"bedrooms" integer DEFAULT 0 NOT NULL,
	"bathrooms" integer DEFAULT 0 NOT NULL,
	"sqft" integer DEFAULT 0 NOT NULL,
	"handover_date" text DEFAULT '' NOT NULL,
	"type" text DEFAULT '' NOT NULL,
	"status" text DEFAULT '' NOT NULL,
	"community" text DEFAULT '' NOT NULL,
	"community_slug" text DEFAULT '' NOT NULL,
	"address" text DEFAULT '' NOT NULL,
	"images" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"amenities" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"floor_plan" text,
	"featured" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"details" text DEFAULT '',
	"payment_plan" text DEFAULT '',
	"is_luxe" boolean DEFAULT false,
	CONSTRAINT "properties_slug_key" UNIQUE("slug")
);
