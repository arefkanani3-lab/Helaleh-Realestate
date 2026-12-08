import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useLocation } from "wouter";

const typeToLabel = {
  apartments: "Apartments",
  villas: "Villas",
  penthouses: "Penthouses",
  townhouses: "Townhouses",
  plots: "Plots",
  furnished: "Furnished",
};

const properties = [
  {
    id: 1,
    title: "Opera District High-Rise",
    location: "Downtown Dubai",
    price: "AED 12,500,000",
    specs: "3 Beds • 4 Baths • 3,200 sqft",
    type: "Apartments",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "opera-district-high-rise"
  },
  {
    id: 2,
    title: "Signature Frond Estate",
    location: "Palm Jumeirah",
    price: "AED 85,000,000",
    specs: "6 Beds • 8 Baths • 14,000 sqft",
    type: "Villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "signature-frond-estate"
  },
  {
    id: 3,
    title: "Sky Penthouse at Address",
    location: "Downtown Dubai",
    price: "AED 32,000,000",
    specs: "4 Beds • 5 Baths • 9,800 sqft",
    type: "Penthouses",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "sky-penthouse-address"
  },
  {
    id: 4,
    title: "Contemporary Fairway Home",
    location: "Dubai Hills Estate",
    price: "AED 9,500,000",
    specs: "4 Beds • 5 Baths • 4,500 sqft",
    type: "Townhouses",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "contemporary-fairway-home"
  },
  {
    id: 5,
    title: "Bvlgari Island Custom Plot",
    location: "Jumeira Bay Island",
    price: "AED 150,000,000",
    specs: "Plot • Sea Views • 25,000 sqft",
    type: "Plots",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "bvlgari-island-custom-plot"
  },
  {
    id: 6,
    title: "Turnkey Botanical Mansion",
    location: "Al Barari",
    price: "AED 45,000,000",
    specs: "5 Beds • 7 Baths • 12,000 sqft",
    type: "Furnished",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800&h=600",
    slug: "turnkey-botanical-mansion"
  }
];

const categories = ["All", "Apartments", "Villas", "Penthouses", "Townhouses", "Plots", "Furnished"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function BuyCollection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [location] = useLocation();

  const selectedType = useMemo(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    return (params.get("type") || "").toLowerCase();
  }, [location]);

  const filteredProperties =
    selectedType
      ? properties.filter((property) => property.type.toLowerCase() === typeToLabel[selectedType]?.toLowerCase())
      : activeCategory === "All"
        ? properties
        : properties.filter((property) => property.type.toLowerCase() === activeCategory.toLowerCase());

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
          {selectedType ? `Buy ${typeToLabel[selectedType] || "Properties"}` : "Buy Your Dream Property"}
        </h1>
        <p className="text-gray-400 text-lg mb-10">
          {selectedType ? `Filtered collection for ${typeToLabel[selectedType] || "all categories"}.` : "Discover Dubai's finest luxury residences tailored to your lifestyle."}
        </p>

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
              {category}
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
                  src={property.image}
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
                  {property.location}
                </p>

                <div className="border-t border-white/10 my-4" />

                <div className="flex flex-col gap-3">
                  <div className="text-white font-light text-sm">
                    <span className="text-[#d4af37]">{property.price}</span>
                  </div>
                  <div className="text-gray-500 font-light text-sm">
                    {property.specs}
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredProperties.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 py-20 text-center"
        >
          <p className="text-gray-400 text-lg">
            No properties found in this category. Try another filter.
          </p>
        </motion.div>
      )}
    </div>
  );
}
