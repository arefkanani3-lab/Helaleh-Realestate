import { motion } from "framer-motion";
import { Link } from "wouter";

const communities = [
  { id: 1, name: "Jumeira Bay Island", title: "The Billionaire's Private Atoll", entryPrice: "AED 15M+", roi: "6.5%", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1200&h=600" },
  { id: 2, name: "Palm Jumeirah", title: "The Global Waterfront Trophy", entryPrice: "AED 5M+", roi: "5.8%", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=600" },
  { id: 3, name: "Emirates Hills", title: "The Legacy Estate", entryPrice: "AED 12M+", roi: "4.5%", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200&h=600" },
  { id: 4, name: "Dubai Hills Grove", title: "The Modern Wealth Hub", entryPrice: "AED 2M+", roi: "8%", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=600" },
  { id: 5, name: "Downtown Dubai", title: "Apex of Urban Alpha", entryPrice: "AED 5M+", roi: "6.8%", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200&h=600" },
  { id: 6, name: "Al Barari", title: "The Secluded Eco-Palace", entryPrice: "AED 7M+", roi: "6.0%", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1200&h=600" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function CommunitiesDirectory() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      {/* Header Section */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-16 text-center"
      >
        <h1 className="text-5xl font-serif text-white mb-6">
          Prestigious Enclaves
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          Curated dossiers on Dubai's most exclusive neighborhoods. Explore the scarcity, prestige, and investment alpha of UHNWI territories.
        </p>
      </motion.div>

      {/* Cinematic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto px-6">
        {communities.map((community, index) => (
          <Link key={community.id} href={`/community/${community.name.toLowerCase().replace(/\s+/g, '-')}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="relative overflow-hidden h-[450px] group cursor-pointer border border-white/5 hover:border-[#d4af37]/40 transition-colors duration-500 rounded-sm"
              data-testid={`community-card-${community.id}`}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-[2s] ease-in-out"
                style={{ backgroundImage: `url(${community.image})` }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Bottom-Aligned Content */}
              <div className="relative z-10 flex flex-col h-full justify-end p-10">
                {/* Nickname */}
                <span className="text-[#d4af37] text-xs uppercase tracking-[0.2em] mb-3">
                  {community.title}
                </span>

                {/* Community Name */}
                <h3 className="text-4xl font-serif text-white mb-6">
                  {community.name}
                </h3>

                {/* Dividing Line */}
                <div className="w-12 h-[1px] bg-[#d4af37]/50 mb-6" />

                {/* Stats Row */}
                <div className="flex space-x-8 text-sm">
                  <div>
                    <span className="text-white/60 text-xs block uppercase tracking-[0.1em] mb-1">Entry Price</span>
                    <span className="text-[#d4af37] font-light">{community.entryPrice}</span>
                  </div>
                  <div>
                    <span className="text-white/60 text-xs block uppercase tracking-[0.1em] mb-1">Avg ROI</span>
                    <span className="text-[#d4af37] font-light">{community.roi}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
