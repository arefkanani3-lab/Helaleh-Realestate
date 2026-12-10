import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useSearch } from "wouter";
import { Search, Loader2, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useFxRates, priceLines, propertyMarket, formatArea } from "@/lib/currency";
import PrivateListingsCTA from "@/components/PrivateListingsCTA";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

function formatAED(value) {
  if (typeof value !== "number" || !isFinite(value)) return "";
  return `AED ${value.toLocaleString()}`;
}

export default function LuxeCollection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useLocation();
  const searchString = useSearch();
  const [activeType, setActiveType] = useState("");
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["/api/properties"],
  });
  const { data: fx } = useFxRates();

  // True only when explicitly on the /luxe route — keeps /collection showing all properties
  const isLuxeRoute = location === "/luxe" || location.startsWith("/luxe?");

  useEffect(() => {
    const params = new URLSearchParams(searchString || "");
    const next = (params.get("type") || "").trim();
    setActiveType(next);
  }, [searchString]);

  const typeParam = activeType;

  const clearTypeFilter = () => {
    setLocation(isLuxeRoute ? "/luxe" : "/collection");
  };

  const filtered = useMemo(() => {
    let list = isLuxeRoute
      ? properties.filter((p) => p.isLuxe === true)
      : [...properties];
    if (typeParam) {
      const normalized = typeParam.toLowerCase().trim().replace(/s$/, "");
      list = list.filter((p) => {
        const propType = (p.type || "").toLowerCase().trim();
        if (!propType) return false;
        const propSingular = propType.replace(/s$/, "");
        return (
          propType.includes(normalized) ||
          normalized.includes(propSingular) ||
          propSingular === normalized
        );
      });
    }
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) => {
      const haystack = [p.title, p.community, p.communitySlug, p.type, p.address]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [properties, searchQuery, typeParam]);

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <h1 className="text-5xl font-serif text-white mb-4">
          {isLuxeRoute ? "The Exclusive Portfolio" : "All Properties"}
          <span
            className="ml-3 align-middle text-[10px] tracking-[0.3em] uppercase text-white/25 font-sans"
            data-testid="text-collection-version"
          >
            {isLuxeRoute ? "v3.4" : "v3.1"}
          </span>
        </h1>
        <p className="text-gray-400 text-lg">
          {isLuxeRoute
            ? "Curated ultra-luxury residences for the world's most discerning elite."
            : "Browse the full Helaleh portfolio — every property across all categories."}
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto px-6 mb-14">
        <div className="relative group">
          <Search
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4AF37]/70 group-focus-within:text-[#D4AF37] transition-colors"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keyword, location, or property type..."
            className="w-full bg-[#0a0a0a] border border-[#D4AF37]/20 focus:border-[#D4AF37]/60 text-white placeholder:text-white/30 rounded-sm pl-14 pr-5 py-4 text-sm tracking-wide focus:outline-none transition-colors shadow-[0_0_30px_rgba(0,0,0,0.4)]"
            data-testid="input-search-properties"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20" data-testid="loading-collection">
          <Loader2 size={32} className="text-[#D4AF37] animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="px-6 py-16" data-testid="empty-state-collection">
          {properties.length === 0 ? (
            <PrivateListingsCTA market="all" />
          ) : (
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase mb-4">No Results</p>
              <h3 className="font-serif text-2xl md:text-3xl text-white">No exclusive assets match your criteria.</h3>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
          {filtered.map((property, index) => (
            <Link key={property.id} href={`/properties/${property.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="relative group bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer overflow-hidden flex flex-col transition-all duration-500"
                data-testid={`property-card-${property.id}`}
              >
                <div className="w-full h-80 overflow-hidden relative bg-[#0a0a0a]">
                  <img
                    src={property.images?.[0] || "/helaleh-logo-transparent.png"}
                    alt={property.title}
                    className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-[1.5s]"
                  />
                </div>

                <div className="p-8 flex flex-col relative z-10">
                  <div className="text-[#d4af37] text-xs uppercase tracking-[0.2em] mb-3">
                    {property.type}
                  </div>

                  <h3 className="text-2xl font-serif text-white mb-2" data-testid={`text-title-${property.id}`}>
                    {property.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-6">
                    {property.community} · {propertyMarket(property)}
                  </p>

                  <div className="border-t border-white/10 my-4" />

                  <div className="flex flex-col gap-3">
                    <div className="text-white font-light text-sm">
                      <span className="text-[#d4af37]">{priceLines(property.price, property.currency, "EUR", fx, false).main}</span>
                      {priceLines(property.price, property.currency, "EUR", fx, false).sub && (
                        <span className="block text-white/35 text-xs mt-1">{priceLines(property.price, property.currency, "EUR", fx, false).sub}</span>
                      )}
                    </div>
                    <div className="text-gray-500 font-light text-sm">
                      {property.bedrooms} Beds • {property.bathrooms} Baths • {formatArea(property.sqft || 0, propertyMarket(property))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
