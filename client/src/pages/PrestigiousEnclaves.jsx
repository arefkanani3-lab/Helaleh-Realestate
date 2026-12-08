import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

const enclaves = [
  {
    name: "Palm Jumeirah",
    subtitle: "The Global Waterfront Trophy",
    narrative: "The ultimate waterfront flex. Signature frond mansions offer private beaches and highly resilient offshore asset valuation.",
    alpha: "Entry: AED 10M+ | Scarcity: High | Asset: Beachfront Estates",
    image: "/images/community-palm.png",
    slug: "palm-jumeirah"
  },
  {
    name: "Emirates Hills",
    subtitle: "The Legacy Estate",
    narrative: "The 'Beverly Hills of the Middle East'. Sprawling golf-course estates designed for multi-generational wealth preservation.",
    alpha: "Entry: AED 12M+ | Scarcity: Established | Asset: Mega-Mansions",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
    slug: "emirates-hills"
  },
  {
    name: "Dubai Hills Grove",
    subtitle: "The Modern Wealth Hub",
    narrative: "Known as the 'Street of Dreams'. Contemporary mansions blending lush fairways with ultimate urban connectivity.",
    alpha: "Entry: AED 8M+ | Scarcity: Moderate | Asset: Golf Course Villas",
    image: "/images/community-hills.png",
    slug: "dubai-hills-estate"
  },
  {
    name: "Downtown Dubai",
    subtitle: "Apex of Urban Alpha",
    narrative: "Unparalleled skyline dominance in the Opera District. Blue-chip liquidity through branded mega-penthouses.",
    alpha: "Entry: AED 5M+ | Scarcity: Low (Penthouses) | Asset: Branded Residences",
    image: "https://images.unsplash.com/photo-1604999565976-8913ad2ddb7c?auto=format&fit=crop&q=80&w=1600",
    slug: "downtown-dubai"
  },
  {
    name: "Al Barari",
    subtitle: "The Secluded Eco-Palace",
    narrative: "The new paradigm of UHNW living. A hidden sanctuary of botanical lakes and ultra-private, nature-immersed estates.",
    alpha: "Entry: AED 7M+ | Scarcity: High | Asset: Forest Sanctuaries",
    image: "/al-barari.jpg",
    slug: "al-barari"
  }
];

export default function PrestigiousEnclaves() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28">
      {/* Hero Header */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-16">
        <motion.div {...fadeIn}>
          <h1 className="text-5xl md:text-7xl font-serif text-white">
            Prestigious Enclaves.
          </h1>
          <p className="text-gray-400 mt-6 max-w-2xl text-lg leading-relaxed">
            Curated dossiers on Dubai's most exclusive neighborhoods. Explore the scarcity, prestige, and investment alpha of UHNWI territories.
          </p>
        </motion.div>
      </section>

      {/* Enclaves Gallery */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 px-4 md:px-12 pb-24 max-w-[1440px] mx-auto">
        {enclaves.map((enclave, index) => (
          <Link key={enclave.name} href={`/communities/${enclave.slug}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/30 transition-colors duration-500 cursor-pointer flex flex-col h-full group"
              data-testid={`card-enclave-${index}`}
            >
              {/* Image */}
              <div className="w-full h-64 md:h-72 overflow-hidden relative">
                <img
                  src={enclave.image}
                  alt={enclave.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent opacity-90" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1 relative z-10 -mt-6">
                <h2 className="text-2xl font-serif text-white mb-2">{enclave.name}</h2>
                <p className="text-[#d4af37] text-xs uppercase tracking-widest mb-4">{enclave.subtitle}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  {enclave.narrative}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-2">Investment Alpha</p>
                  <p className="text-[#d4af37]/80 font-mono text-sm tracking-tight">
                    {enclave.alpha}
                  </p>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </section>
    </div>
  );
}
