import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useFxRates, priceLines, DISPLAY_CURRENCIES, DEFAULT_CURRENCY, propertyMarket, formatArea } from "@/lib/currency";
import PrivateListingsCTA from "@/components/PrivateListingsCTA";

const typeToLabel = {
  apartment: "Apartment", apartments: "Apartment",
  villa: "Villa", villas: "Villa",
  penthouse: "Penthouse", penthouses: "Penthouse",
  townhouse: "Townhouse", townhouses: "Townhouse",
  plot: "Plot", plots: "Plot",
  furnished: "Furnished",
};

const categories = ["All", "Apartment", "Villa", "Penthouse", "Townhouse", "Plot", "Furnished"];
const markets = ["All", "Spain", "Dubai"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function BuyCollection() {
  const search = useSearch();
  const params = useMemo(() => new URLSearchParams(search || ""), [search]);
  const urlType = typeToLabel[(params.get("type") || "").toLowerCase()] || "";
  const urlMarket = (params.get("market") || "").toLowerCase() === "spain" ? "Spain" : (params.get("market") || "").toLowerCase() === "dubai" ? "Dubai" : "All";

  const [activeCategory, setActiveCategory] = useState(urlType || "All");
  const [activeMarket, setActiveMarket] = useState(urlMarket);
  const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
  useEffect(() => { setActiveCategory(urlType || "All"); }, [urlType]);
  useEffect(() => { setActiveMarket(urlMarket); }, [urlMarket]);

  const { data: properties = [], isLoading } = useQuery({ queryKey: ["/api/properties"] });
  const { data: fx } = useFxRates();

  const filteredProperties = properties.filter((p) => {
    const typeOk = activeCategory === "All" ||
      (activeCategory === "Furnished" ? /furnish/i.test(`${p.type} ${p.description || ""}`) : String(p.type).toLowerCase() === activeCategory.toLowerCase());
    const marketOk = activeMarket === "All" || propertyMarket(p) === activeMarket;
    return typeOk && marketOk;
  });

  const heading = activeMarket === "Spain" ? "Property in Spain" : activeMarket === "Dubai" ? "Property in Dubai" :
    activeCategory !== "All" ? `Buy ${activeCategory}s` : "Buy Your Dream Property";
  const sub = activeMarket === "Spain" ? "Villas and apartments on the Costa del Sol, in Madrid and Barcelona." :
    activeMarket === "Dubai" ? "Residences in Dubai's most prestigious communities." :
    "Luxury residences in Spain and Dubai, tailored to your lifestyle.";

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      {/* Header Section */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-12"
      >
        <h1 className="text-5xl font-serif text-white mb-4">
          {heading}
        </h1>
        <p className="text-gray-400 text-lg mb-10">
          {sub}
        </p>

        {/* Market + currency */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
            {markets.map((m) => (
              <button key={m} onClick={() => setActiveMarket(m)} data-testid={`market-${m.toLowerCase()}`}
                className={`px-5 py-2 rounded-md text-[11px] tracking-widest uppercase transition-all ${activeMarket === m ? "bg-[#D4AF37] text-[#1A1A1A]" : "text-white/50 hover:text-white"}`}>
                {m === "All" ? "Spain & Dubai" : m}
              </button>
            ))}
          </div>
          <div className={`flex bg-white/5 p-1 rounded-lg border border-white/10 ${properties.length === 0 ? "hidden" : ""}`}>
            {DISPLAY_CURRENCIES.map((c) => (
              <button key={c} onClick={() => setCurrency(c)} data-testid={`currency-${c.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-md text-[10px] tracking-widest uppercase transition-all ${currency === c ? "bg-white/15 text-white" : "text-white/40 hover:text-white"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Tab UI */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-2 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap text-sm tracking-[0.1em] uppercase font-light transition-all duration-300 pb-2 ${
                activeCategory === category
                  ? "text-[#d4af37] border-b-2 border-[#d4af37]"
                  : "text-gray-500 hover:text-gray-300 border-b-2 border-transparent"
              }`}
              data-testid={`filter-${category.toLowerCase()}`}
            >
              {category === "All" ? "All" : category === "Furnished" ? "Furnished" : `${category}s`}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6 pb-20">
        {filteredProperties.map((property, index) => (
          <Link key={property.id} href={`/properties/${property.slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="relative group bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer overflow-hidden flex flex-col transition-all duration-500"
              data-testid={`property-card-${property.id}`}
            >
              {/* Image */}
              <div className="w-full h-80 overflow-hidden relative">
                <img
                  src={property.images?.[0] || "/helaleh-logo-transparent.png"}
                  alt={property.title}
                  className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-[1.5s]"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col relative z-10">
                <div className="text-[#d4af37] text-xs uppercase tracking-[0.2em] mb-3">
                  {property.type}
                </div>

                <h3 className="text-2xl font-serif text-white mb-2">
                  {property.title}
                </h3>

                <p className="text-gray-400 text-sm mb-6">
                  {property.community} · {propertyMarket(property)}
                </p>

                <div className="border-t border-white/10 my-4" />

                <div className="flex flex-col gap-3">
                  <div className="text-white font-light text-sm">
                    <span className="text-[#d4af37]">{priceLines(property.price, property.currency, currency, fx, false).main}</span>
                    {priceLines(property.price, property.currency, currency, fx, false).sub && (
                      <span className="block text-white/35 text-xs mt-1">{priceLines(property.price, property.currency, currency, fx, false).sub}</span>
                    )}
                  </div>
                  <div className="text-gray-500 font-light text-sm">
                    {property.bedrooms} Beds • {property.bathrooms} Baths • {formatArea(property.sqft, propertyMarket(property))}
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {!isLoading && filteredProperties.length === 0 && (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <PrivateListingsCTA market={activeMarket === "All" ? "all" : activeMarket} />
        </div>
      )}
    </div>
  );
}
