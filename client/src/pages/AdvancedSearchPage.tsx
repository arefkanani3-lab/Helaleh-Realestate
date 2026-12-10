import { useState, useMemo, useCallback } from "react";
import { useFxRates, convert, propertyMarket, qualifiesForGoldenVisa, priceLines, formatArea, type FxRates } from "@/lib/currency";
import PrivateListingsCTA from "@/components/PrivateListingsCTA";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SlidersHorizontal, Sparkles, Bed, Bath, Maximize, Loader2, SearchX } from "lucide-react";
import AdvancedSearchBar, { FilterState } from "@/components/AdvancedSearchBar";
import type { Property } from "@shared/schema";

// ─── helpers ──────────────────────────────────────────────────────────────────

function formatAED(price: number): string {
  if (price >= 1_000_000) {
    const m = price / 1_000_000;
    return `AED ${m % 1 === 0 ? m : m.toFixed(1)}M`;
  }
  return `AED ${price.toLocaleString()}`;
}

/** Extract bedroom count from a label like "3 Beds", "Studio", "1 Bed" */
function bedroomLabelToNumber(label: string): number | null {
  if (!label) return null;
  if (label.toLowerCase() === "studio") return 0;
  const match = label.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}

/** Returns true if property qualifies as "near completion" */
function isNearCompletion(property: Property): boolean {
  const status = (property.status ?? "").toLowerCase();
  if (status.includes("near") || status.includes("complet")) return true;

  // Parse "Q3 2026" / "Q4 2026" style handoverDate — within 12 months of June 2026
  const match = (property.handoverDate ?? "").match(/Q([1-4])\s*(\d{4})/i);
  if (match) {
    const quarter = parseInt(match[1]);
    const year = parseInt(match[2]);
    const quarterEndMonth = quarter * 3; // Q1→3, Q2→6, Q3→9, Q4→12
    const handoverDate = new Date(year, quarterEndMonth - 1, 1);
    const cutoff = new Date(2027, 5, 1); // June 2027 — 12 months from today
    const now = new Date(2026, 5, 1);    // June 2026 — today
    return handoverDate >= now && handoverDate <= cutoff;
  }
  return false;
}

function applyFilters(properties: Property[], filters: FilterState, fx?: FxRates | null): Property[] {
  // Price filters are entered in euros.
  const filterCurrency = "EUR";
  const priceIn = (p: Property) => {
    const v = convert(p.price, p.currency, filterCurrency, fx);
    return v == null ? null : v;
  };
  return properties.filter((p) => {
    // Property type
    if (filters.propertyType) {
      if ((p.type ?? "").toLowerCase() !== filters.propertyType.toLowerCase()) return false;
    }

    // Bedrooms
    if (filters.bedrooms) {
      const target = bedroomLabelToNumber(filters.bedrooms);
      if (target !== null && p.bedrooms !== target) return false;
    }

    // Market
    if (filters.market && propertyMarket(p) !== filters.market) return false;

    // Min price
    if (filters.minPrice) {
      const min = parseFloat(filters.minPrice);
      const v = priceIn(p);
      if (!isNaN(min) && v != null && v < min) return false;
    }

    // Max price
    if (filters.maxPrice) {
      const max = parseFloat(filters.maxPrice);
      const v = priceIn(p);
      if (!isNaN(max) && v != null && v > max) return false;
    }

    // Developer — Property has no developer field; match against community as fallback
    if (filters.developer) {
      const dev = filters.developer.toLowerCase();
      const communityMatch = (p.community ?? "").toLowerCase().includes(dev);
      const addressMatch = (p.address ?? "").toLowerCase().includes(dev);
      if (!communityMatch && !addressMatch) return false;
    }

    // Near completion
    if (filters.nearCompletion && !isNearCompletion(p)) return false;

    return true;
  });
}

// ─── Property card (identical design to Home.tsx Featured Exclusives) ──────────

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const { data: fx } = useFxRates();
  return (
    <Link href={`/properties/${property.slug}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
        className="group cursor-pointer"
        data-testid={`card-search-result-${property.id}`}
      >
        {/* Image block */}
        <div
          className="relative aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#1a1a1a] border border-[#D4AF37]/10"
          data-testid={`img-property-${property.id}`}
        >
          <img
            src={property.images?.[0] || "/helaleh-logo-transparent.png"}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Golden Visa badge */}
          {qualifiesForGoldenVisa(property) && (
            <div className="absolute top-4 right-4 z-20">
              <div className="px-3 py-1.5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] rounded-full shadow-xl border border-white/20 flex items-center gap-1.5">
                <Sparkles size={10} className="text-[#1A1A1A]" />
                <span className="text-[#1A1A1A] text-[9px] font-bold tracking-wider uppercase">
                  Golden Visa Eligible
                </span>
              </div>
            </div>
          )}

          {/* Status badge */}
          <div className="absolute top-4 left-4">
            <span
              className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-md text-white text-xs tracking-[0.1em] uppercase border border-white/20"
              data-testid={`text-status-${property.id}`}
            >
              {property.status}
            </span>
          </div>

          {/* Title overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-serif text-xl mb-1" data-testid={`text-title-${property.id}`}>
              {property.title}
            </p>
            <p className="text-white/60 text-xs tracking-wide">{property.community}</p>
          </div>
        </div>

        {/* Info block */}
        <div className="px-1 pb-2">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <p className="text-white font-serif text-xl leading-tight" data-testid={`text-price-${property.id}`}>
                {priceLines(property.price, property.currency, "EUR", fx).main}
              </p>
              {priceLines(property.price, property.currency, "EUR", fx).sub && (
                <p className="text-white/35 text-xs mt-1">{priceLines(property.price, property.currency, "EUR", fx).sub}</p>
              )}
            </div>
            <span className="text-white/40 text-xs tracking-[0.1em] uppercase whitespace-nowrap">
              {property.type}
            </span>
          </div>

          <div className="relative min-h-10">
            {/* Default specs */}
            <div className="absolute inset-0 flex flex-wrap items-center gap-4 md:gap-6 text-white/40 transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-2">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <Bed size={14} />
                <span className="text-sm">{property.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <Bath size={14} />
                <span className="text-sm">{property.bathrooms}</span>
              </div>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <Maximize size={14} />
                <span className="text-sm">{formatArea(property.sqft ?? 0, propertyMarket(property))}</span>
              </div>
            </div>

            {/* Hover investment stats */}
            <div className="absolute inset-0 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex flex-col">
                  <span className="text-[9px] text-[#D4AF37] uppercase tracking-tighter font-bold">
                    Market
                  </span>
                  <span className="text-sm text-white font-medium">{propertyMarket(property)}</span>
                </div>
                <div className="w-px h-6 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-[#D4AF37] uppercase tracking-tighter font-bold">
                    Handover
                  </span>
                  <span className="text-sm text-white font-medium">{property.handoverDate || "TBC"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

// ─── Empty state ───────────────────────────────────────────────────────────────

function EmptyState({ searched }: { searched: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-24 px-6 text-center"
      data-testid="empty-state-search"
    >
      <div className="w-16 h-16 rounded-full border border-[#D4AF37]/15 flex items-center justify-center mb-6 bg-[#D4AF37]/5">
        <SearchX size={24} className="text-[#D4AF37]/40" />
      </div>
      <p className="text-[#D4AF37] text-[10px] tracking-[0.35em] uppercase mb-3">No Results</p>
      <h3 className="font-serif text-2xl text-white mb-3">
        {searched
          ? "No properties match your criteria"
          : "No properties available"}
      </h3>
      <p className="text-white/30 text-sm leading-relaxed max-w-sm">
        {searched
          ? "No properties found matching your precise criteria. Please adjust your filters to explore more options."
          : "The portfolio is being updated. Please check back shortly."}
      </p>
    </motion.div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AdvancedSearchPage() {
  const { data: allProperties = [], isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });
  const { data: fx } = useFxRates();

  const [activeFilters, setActiveFilters] = useState<FilterState | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback((filters: FilterState) => {
    setActiveFilters(filters);
    setHasSearched(true);
  }, []);

  const displayedProperties = useMemo<Property[]>(() => {
    if (!hasSearched) return [];
    if (!activeFilters) return allProperties;
    return applyFilters(allProperties, activeFilters, fx);
  }, [allProperties, activeFilters, hasSearched, fx]);

  const resultCount = displayedProperties.length;
  const totalCount = allProperties.length;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* ── Hero header ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 xl:px-16 pt-36 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5">
              <SlidersHorizontal size={11} className="text-[#D4AF37]/70" />
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37]/70 font-medium">
                Advanced Property Search
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl text-white mb-4 tracking-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                Home in Spain or Dubai
              </span>
            </h1>

            <p className="text-white/35 text-[13px] tracking-wide max-w-md mx-auto leading-relaxed">
              Filter by market, type, bedrooms, budget, developer and more to surface exactly the asset you want.
            </p>
          </motion.div>

          {/* Search bar — passes onSearch to keep results on this page */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AdvancedSearchBar onSearch={handleSearch} />
          </motion.div>
        </div>
      </div>

      {/* ── Results area ────────────────────────────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 xl:px-16 pb-28">

        {/* Results header — shown after first search */}
        <AnimatePresence>
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center justify-between mt-10 mb-8 pb-5 border-b border-white/[0.06]"
            >
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]/60 mb-1">Results</p>
                <p className="text-white font-serif text-2xl" data-testid="text-result-count">
                  {resultCount}{" "}
                  <span className="text-white/40 text-lg">
                    {resultCount === 1 ? "property" : "properties"}
                  </span>
                  {resultCount < totalCount && (
                    <span className="text-white/25 text-base ml-2">of {totalCount}</span>
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => { setActiveFilters(null); setHasSearched(false); }}
                data-testid="button-show-all"
                className="text-[10px] tracking-[0.2em] uppercase text-white/25 hover:text-[#D4AF37]/70 transition-colors underline underline-offset-2"
              >
                Show all
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading state */}
        {isLoading ? (
          <div className="flex items-center justify-center py-28" data-testid="loading-search">
            <Loader2 size={32} className="text-[#D4AF37] animate-spin" />
          </div>
        ) : allProperties.length === 0 ? (
          <div className="py-10"><PrivateListingsCTA market="all" /></div>
        ) : !hasSearched ? null : displayedProperties.length === 0 ? (
          <EmptyState searched={hasSearched} />
        ) : (
          <motion.div
            key={JSON.stringify(activeFilters)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-testid="grid-search-results"
          >
            {displayedProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
