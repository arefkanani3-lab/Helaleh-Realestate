import pg from "pg";

pg.types.setTypeParser(20, (val: string) => parseInt(val, 10));

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function seedProperties(pool: pg.Pool) {
  await pool.query(`ALTER TABLE properties ADD COLUMN IF NOT EXISTS details TEXT DEFAULT ''`);
  await pool.query(`ALTER TABLE properties ADD COLUMN IF NOT EXISTS payment_plan TEXT DEFAULT ''`);
  await pool.query(`ALTER TABLE properties ADD COLUMN IF NOT EXISTS is_luxe BOOLEAN DEFAULT false`);
  const { rows } = await pool.query("SELECT COUNT(*) FROM properties");
  if (parseInt(rows[0].count, 10) > 0) return;
  const seed = [
    {
      title: "The Royal Palm Villa",
      slug: "royal-palm-villa",
      description: "An extraordinary waterfront villa on Palm Jumeirah.",
      details: "A statement waterfront residence with timeless interiors, private beach access, and expansive entertaining spaces.",
      price: 45000000,
      currency: "AED",
      bedrooms: 6,
      bathrooms: 8,
      sqft: 14500,
      handover_date: "Ready",
      type: "Villa",
      status: "Available",
      community: "Palm Jumeirah",
      community_slug: "palm-jumeirah",
      address: "Frond N, Palm Jumeirah, Dubai",
      images: JSON.stringify(["/images/property-1.png", "/images/property-1-interior.png"]),
      amenities: JSON.stringify(["Private Beach", "Infinity Pool", "Home Cinema", "Wine Cellar"]),
      featured: true,
    },
    {
      title: "Sky Penthouse at Address",
      slug: "sky-penthouse-address",
      description: "Full-floor penthouse on the 65th floor of Address Sky View.",
      details: "A full-floor penthouse with skyline views, private elevator access, and a grand entertaining terrace.",
      price: 32000000,
      currency: "AED",
      bedrooms: 4,
      bathrooms: 6,
      sqft: 9800,
      handover_date: "Q2 2026",
      type: "Penthouse",
      status: "Off-Plan",
      community: "Downtown Dubai",
      community_slug: "downtown-dubai",
      address: "Address Sky View, Downtown Dubai",
      images: JSON.stringify(["/images/property-2.png", "/images/property-2-terrace.png"]),
      amenities: JSON.stringify(["Rooftop Pool", "Private Elevator", "Concierge"]),
      featured: true,
    },
    {
      title: "Azure Beachfront Estate",
      slug: "azure-beachfront-estate",
      description: "Breathtaking beachfront estate spanning 18,000 sq ft on Palm Jumeirah.",
      details: "A commanding beachfront estate with direct sand access, sculpted landscaping, and resort-style amenities.",
      price: 68000000,
      currency: "AED",
      bedrooms: 7,
      bathrooms: 10,
      sqft: 18000,
      handover_date: "Ready",
      type: "Villa",
      status: "Available",
      community: "Palm Jumeirah",
      community_slug: "palm-jumeirah",
      address: "The Tip, Palm Jumeirah, Dubai",
      images: JSON.stringify(["/images/property-3.png", "/images/property-3-bath.png"]),
      amenities: JSON.stringify(["Private Beach", "Yacht Pier", "Lap Pool"]),
      featured: true,
    },
  ];
  for (const p of seed) {
    await pool.query(
      `INSERT INTO properties (title, slug, description, details, price, currency, bedrooms, bathrooms, sqft, handover_date, type, status, community, community_slug, address, images, amenities, featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17::jsonb,$18)
       ON CONFLICT (slug) DO NOTHING`,
      [p.title, p.slug, p.description, p.details, p.price, p.currency, p.bedrooms, p.bathrooms, p.sqft, p.handover_date, p.type, p.status, p.community, p.community_slug, p.address, p.images, p.amenities, p.featured]
    );
  }
}

export async function seedArticles(pool: pg.Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS articles (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT '',
      date TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      meta_title TEXT NOT NULL DEFAULT '',
      meta_desc TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'OPTIMIZED'
    )
  `);
  await pool.query(`ALTER TABLE articles ADD COLUMN IF NOT EXISTS excerpt TEXT NOT NULL DEFAULT ''`);
  await pool.query(`ALTER TABLE articles ADD COLUMN IF NOT EXISTS keywords TEXT NOT NULL DEFAULT ''`);
  const { rows } = await pool.query("SELECT COUNT(*) FROM articles");
  if (parseInt(rows[0].count, 10) > 0) return;

  const seed = [
    {
      slug: "ai-reshaping-luxury-real-estate",
      title: "How AI is Reshaping Dubai's Luxury Real Estate Market in 2026",
      category: "MARKET INTELLIGENCE",
      date: "FEB 24, 2026",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600",
      meta_title: "AI in Dubai Real Estate 2026 | Helaleh",
      meta_desc: "Discover how artificial intelligence and predictive analytics are transforming how UHNWIs invest in Dubai's ultra-luxury property market.",
      status: "OPTIMIZED",
      content: `<p>The integration of Artificial Intelligence in real estate has moved beyond simple automation; it is now the cornerstone of hyper-personalized asset acquisition. In 2026, Dubai stands at the forefront of this revolution.</p><p>At Helaleh, our proprietary algorithms analyze decades of transaction data, market sentiment, infrastructure development timelines, and global capital flows to identify emerging ultra-prime opportunities months before market awareness.</p><h3>The Three Pillars of AI-Driven Acquisition:</h3><p><strong>1. Predictive Neighborhood Alpha</strong> – Our algorithms monitor 47 data points across each enclave: permitting activity, celebrity relocations, infrastructure completions, and wealth migration patterns.</p><p><strong>2. Off-Market Intelligence</strong> – Traditional listings are for the masses. Our AI scours private networks, family office portfolios, and pre-listing cycles to surface properties never marketed publicly.</p><p><strong>3. Comparative Asset Architecture</strong> – The algorithms position properties within your broader portfolio, calculate optimal leverage ratios, and recommend strategic repositioning to maximize after-tax returns.</p><p>For the global elite, this shift from emotional decisions to algorithmic precision represents a fundamental upgrade in how ultra-luxury real estate is acquired.</p>`,
    },
    {
      slug: "ultimate-guide-uae-golden-visa",
      title: "The Ultimate Guide to the UAE Golden Visa Through Property Investment",
      category: "NEWS & UPDATES",
      date: "FEB 15, 2026",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600",
      meta_title: "UAE Golden Visa Guide via Property Investment",
      meta_desc: "Secure your 10-year UAE residency through strategic real estate investment. A complete guide for global investors.",
      status: "OPTIMIZED",
      content: `<p>The UAE Golden Visa has transitioned from a mere residency perk to a fundamental component of global wealth structuring. Purchasing property valued at AED 2,000,000 or more unlocks a 10-year, renewable residency extending to immediate family and domestic staff.</p><h3>The Mechanics:</h3><p><strong>Residency Duration:</strong> 10 years, renewable indefinitely. No wealth requirements, minimum income, or complex bureaucratic hurdles.</p><p><strong>Family Coverage:</strong> Your spouse, children (up to age 25), and dependent parents are all included — critical for wealth preservation planning.</p><p><strong>Investment Flexibility:</strong> AED 2M in Dubai, Abu Dhabi, or any Emirate. Ready properties, off-plan developments, and commercial real estate all qualify.</p><h3>The Wealth Planning Advantage:</h3><p>For European, UK, and North American investors facing escalating wealth taxes, the Golden Visa is a strategic gateway. Combined with the UAE's 0% personal income tax and favorable corporate tax structures, it creates a compelling relocation framework.</p>`,
    },
    {
      slug: "rise-of-branded-residences",
      title: "The Rise of Branded Residences: A $5B Market",
      category: "MARKET INTELLIGENCE",
      date: "MAR 01, 2026",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600",
      meta_title: "Branded Residences Dubai: A $5B Market",
      meta_desc: "Why UHNWIs are paying a 30% premium for Bugatti, Armani, and Bvlgari branded residences in Dubai.",
      status: "OPTIMIZED",
      content: `<p>The demand for Branded Residences in Dubai has exploded into a $5 Billion sector. For the global elite, a home is no longer just an asset; it is a brand statement. Collaborations with Bugatti, Bvlgari, and Baccarat are redefining turnkey luxury.</p><p>Investors are willing to pay a 25% to 35% premium for these properties. The appeal lies in the frictionless lifestyle: five-star concierge services, Michelin-starred dining in-house, and proprietary access to brand experiences unavailable to the general market.</p><h3>Market Dynamics:</h3><p><strong>Armani Residences (Dubai Harbour)</strong> – Entry at AED 4.5M, with penthouses at AED 22M+. Secondary market transactions show 18-24% appreciation since launch.</p><p><strong>Bvlgari Residences (Jumeirah Bay Island)</strong> – Exclusively 50 ultra-prime residences. Entry pricing locked at AED 35M+. Limited supply guarantees scarcity-driven appreciation.</p><p><strong>Bugatti Residences (Palm Jumeirah)</strong> – The automotive brand's entry into ultra-luxury residences represents a watershed moment. Pricing begins at AED 30M and extends beyond AED 100M for custom estates.</p>`,
    },
    {
      slug: "tax-arbitrage-dubai-relocation",
      title: "Tax Arbitrage: Why UHNWIs are Relocating to Dubai",
      category: "STRATEGIC ADVISORY",
      date: "FEB 28, 2026",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600",
      meta_title: "Dubai Tax Arbitrage for UHNWIs",
      meta_desc: "Understand the financial mechanics driving billionaires to relocate their wealth and families to Dubai.",
      status: "OPTIMIZED",
      content: `<p>As global tax regimes become increasingly punitive, 'Tax Arbitrage' — the legal relocation of assets and residency to optimize tax liabilities — has made Dubai the wealth capital of the world. With 0% personal income tax, 0% capital gains tax, and a competitive corporate tax structure, the mathematical argument for relocating is undeniable.</p><h3>The Math:</h3><p><strong>Personal Income Tax:</strong> 0% in UAE vs. 37-45% in US, 45-50% in UK, 55%+ in Denmark. For a $1B portfolio generating $50M in annual dividends, the tax savings exceed $20M annually.</p><p><strong>Capital Gains Tax:</strong> 0% in UAE. For investors realizing $100M in gains annually, this represents $20M-$37M in annual savings depending on domicile.</p><p><strong>Wealth Tax:</strong> 0% in UAE. Several European jurisdictions levy annual wealth taxes of 0.5%-1.5% on net worth — all eliminated by UAE residency.</p><h3>Real Estate as the Anchor:</h3><p>Property acquisition in Dubai is the institutional gateway to tax optimization. By establishing UAE residency through premium real estate investment, ultra-high-net-worth individuals secure the legal foundation for comprehensive tax arbitrage.</p>`,
    },
    {
      slug: "inside-emirates-hills-mansions",
      title: "Inside the Ultra-Prime Mansions of Emirates Hills",
      category: "PROPERTY REVIEWS",
      date: "FEB 25, 2026",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600",
      meta_title: "Emirates Hills Mansions | Ultra-Prime Real Estate",
      meta_desc: "An exclusive look inside the 'Beverly Hills of Dubai' and why legacy wealth continues to invest here.",
      status: "OPTIMIZED",
      content: `<p>Often referred to as the 'Beverly Hills of the Middle East', Emirates Hills remains the undisputed sanctuary for legacy wealth in Dubai. Unlike vibrant coastal projects, Emirates Hills offers sprawling acreage, world-class golf course views, and absolute privacy.</p><p>The mansions here are custom-built masterpieces. Recent transactions in 2026 have shattered price-per-square-foot records, driven by severe supply constraints and the undeniable appeal of golf-course adjacency for the ultra-wealthy.</p><h3>Estate Characteristics:</h3><p><strong>Land Plots:</strong> Ranging from 20,000 to 100,000+ square feet. Plot scarcity is the primary driver of appreciation. New plots are rarely released.</p><p><strong>Mansion Specifications:</strong> Homes typically span 15,000 to 35,000 square feet with 6-12 bedroom suites, resort-quality amenities (wine cellars, spa facilities, private cinemas), and architecture by internationally acclaimed firms.</p><p><strong>Market Positioning:</strong> Entry prices begin at AED 20M but rapidly escalate to AED 45M-AED 75M+ for signature estates with optimal positioning.</p><h3>Why Legacy Wealth Holds:</h3><p>Emirates Hills is where old money resides. Multi-generational family offices acquired estates 15-20 years ago at AED 8M-AED 15M. Those same properties now command AED 50M+. The compound appreciation rivals equity market returns with the added benefit of tangible, architectural prestige.</p>`,
    },
  ];

  for (const a of seed) {
    await pool.query(
      `INSERT INTO articles (slug, title, category, date, image, meta_title, meta_desc, content, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (slug) DO NOTHING`,
      [a.slug, a.title, a.category, a.date, a.image, a.meta_title, a.meta_desc, a.content, a.status]
    );
  }
}

export async function seedHomeCommunities(pool: pg.Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS home_communities (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '',
      tag TEXT NOT NULL DEFAULT '',
      property_count TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      is_active BOOLEAN NOT NULL DEFAULT true,
      display_order INTEGER NOT NULL DEFAULT 0,
      description TEXT NOT NULL DEFAULT '',
      avg_price NUMERIC NOT NULL DEFAULT 0,
      roi NUMERIC NOT NULL DEFAULT 0,
      highlights JSONB NOT NULL DEFAULT '[]'
    )
  `);
  const { rows } = await pool.query("SELECT COUNT(*) FROM home_communities");
  if (parseInt(rows[0].count, 10) > 0) return;

  const seed = [
    { title: "Palm Jumeirah", tag: "Waterfront", property_count: "24", image_url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 1, description: "The world's most iconic man-made island, Palm Jumeirah represents the pinnacle of Dubai's luxury real estate.", avg_price: 38000000, roi: 7.2, highlights: JSON.stringify(["Private Beaches", "World-Class Dining", "5-Star Hotels", "Marina & Yacht Clubs"]) },
    { title: "Dubai Hills Estate", tag: "Golf Course", property_count: "18", image_url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 2, description: "A master-planned community by Emaar featuring an 18-hole championship golf course and 1.45 million sq ft of parks.", avg_price: 15000000, roi: 8.5, highlights: JSON.stringify(["Championship Golf Course", "Dubai Hills Mall", "Central Park", "International Schools"]) },
    { title: "Downtown Dubai", tag: "City Center", property_count: "32", image_url: "https://images.unsplash.com/photo-1604999565976-8913ad2ddb7c?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 3, description: "The beating heart of Dubai, home to Burj Khalifa and the Dubai Fountain. Unparalleled skyline dominance.", avg_price: 22000000, roi: 6.5, highlights: JSON.stringify(["Burj Khalifa Views", "Dubai Mall", "Opera District", "Branded Residences"]) },
    { title: "Emirates Hills", tag: "Exclusive Mansions", property_count: "12", image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 4, description: "The Beverly Hills of the Middle East. Sprawling golf-course estates designed for multi-generational wealth preservation.", avg_price: 45000000, roi: 5.8, highlights: JSON.stringify(["Golf Course Estates", "Gated Community", "Elite Neighbours", "Custom Mansions"]) },
    { title: "Bluewaters Island", tag: "Luxury Island", property_count: "15", image_url: "https://images.unsplash.com/photo-1551038247-3d935d1b8a5b?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 5, description: "A vibrant island destination adjacent to JBR, home to Ain Dubai — the world's largest observation wheel.", avg_price: 12000000, roi: 7.0, highlights: JSON.stringify(["Ain Dubai", "Beachfront Access", "Caesars Resort", "Retail & Dining"]) },
    { title: "Jumeirah Bay", tag: "Ultra-Prime Island", property_count: "8", image_url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800", is_active: true, display_order: 6, description: "Dubai's most exclusive island address. Home to the Bulgari Resort and ultra-private mega-mansions for the global elite.", avg_price: 85000000, roi: 4.9, highlights: JSON.stringify(["Bulgari Resort", "Ultra-Private", "Custom Mansions", "Yacht Access"]) },
  ];

  for (const c of seed) {
    await pool.query(
      `INSERT INTO home_communities (title, tag, property_count, image_url, is_active, display_order, description, avg_price, roi, highlights)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb)`,
      [c.title, c.tag, c.property_count, c.image_url, c.is_active, c.display_order, c.description, c.avg_price, c.roi, c.highlights]
    );
  }
}

export async function seedNearCompletionProjects(pool: pg.Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS near_completion_projects (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL DEFAULT '',
      developer TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      handover TEXT NOT NULL DEFAULT '',
      progress INTEGER NOT NULL DEFAULT 0,
      entry_price TEXT NOT NULL DEFAULT ''
    )
  `);
  const { rows } = await pool.query("SELECT COUNT(*) FROM near_completion_projects");
  if (parseInt(rows[0].count, 10) > 0) return;

  const seed = [
    { title: "Orla by Dorchester Collection", developer: "Omniyat", location: "Palm Jumeirah", handover: "Q4 2026", progress: 85, entry_price: "AED 25M+", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600" },
    { title: "Bugatti Residences", developer: "Binghatti", location: "Business Bay", handover: "Q1 2027", progress: 78, entry_price: "AED 18M+", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600" },
    { title: "Keturah Reserve", developer: "MAG", location: "Meydan", handover: "Q3 2026", progress: 92, entry_price: "AED 12M+", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800&h=600" },
    { title: "Cavalli Couture", developer: "DAMAC", location: "Dubai Water Canal", handover: "Q4 2026", progress: 80, entry_price: "AED 16M+", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600" },
  ];

  for (const p of seed) {
    await pool.query(
      `INSERT INTO near_completion_projects (title, developer, location, image, handover, progress, entry_price)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [p.title, p.developer, p.location, p.image, p.handover, p.progress, p.entry_price]
    );
  }
}

export default pool;
