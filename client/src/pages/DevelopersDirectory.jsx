import { motion } from "framer-motion";

const developers = [
  { id: 1, name: "Omniyat", speciality: "Architectural Masterpieces", desc: "Curators of ultra-premium, bespoke living spaces like The Opus and One at Palm Jumeirah.", projects: 8 },
  { id: 2, name: "Emaar Properties", speciality: "The Skyline Creator", desc: "The globally renowned master developer behind Burj Khalifa and Downtown Dubai.", projects: 24 },
  { id: 3, name: "Binghatti", speciality: "Hyper-Branded Residences", desc: "Pioneers of automotive real estate collaborations including Bugatti and Mercedes-Benz Places.", projects: 12 },
  { id: 4, name: "Meraas", speciality: "Exclusive Lifestyle Enclaves", desc: "Creators of Dubai's most sought-after island sanctuaries like Jumeira Bay (Bvlgari Island).", projects: 15 },
  { id: 5, name: "Nakheel", speciality: "Waterfront Pioneers", desc: "The visionary force behind the world-famous Palm Jumeirah and the upcoming Palm Jebel Ali.", projects: 18 },
  { id: 6, name: "DAMAC Properties", speciality: "Fashion-Branded Luxury", desc: "Partnering with global fashion houses like Cavalli, Versace, and de GRISOGONO.", projects: 20 },
  { id: 7, name: "Sobha Realty", speciality: "Backward Integrated Perfection", desc: "Obsessed with quality and precision, offering resort-style living in Sobha Hartland.", projects: 10 },
  { id: 8, name: "Ellington Properties", speciality: "Design-Led Boutique Living", desc: "Crafting exceptionally designed, art-inspired boutique residences for discerning buyers.", projects: 14 },
  { id: 9, name: "Select Group", speciality: "Premium Waterfront Estates", desc: "Dominating the premium Marina and Peninsula markets with high-yield luxury assets.", projects: 11 },
  { id: 10, name: "Majid Al Futtaim", speciality: "Resort-Style Communities", desc: "Masters of creating holistic, ultra-luxurious communities like Tilal Al Ghaf.", projects: 6 }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function DevelopersDirectory() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      {/* Header Section */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-16"
      >
        <h1 className="text-5xl font-serif text-white mb-4">
          Visionary Developers
        </h1>
        <p className="text-gray-400 text-lg">
          The masterminds behind Dubai's most iconic and ultra-prime real estate landscapes.
        </p>
      </motion.div>

      {/* Developers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {developers.map((dev, index) => (
          <motion.div
            key={dev.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/50 transition-all duration-500 p-8 rounded-sm group cursor-pointer flex flex-col h-full"
            data-testid={`developer-card-${dev.id}`}
          >
            {/* Speciality Badge */}
            <span className="text-[#d4af37] text-xs uppercase tracking-widest mb-4 block">
              {dev.speciality}
            </span>

            {/* Developer Name */}
            <h3 className="text-3xl font-serif text-white mb-4 group-hover:text-gray-200 transition-colors">
              {dev.name}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
              {dev.desc}
            </p>

          </motion.div>
        ))}
      </div>
    </div>
  );
}
