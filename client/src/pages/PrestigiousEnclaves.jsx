import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};


// Spain: no photos yet; cards use an illustrated header. Each links to a private consultation.
const spainEnclaves = [
  { name: "Marbella Golden Mile", subtitle: "Between Marbella and Puerto Banús", narrative: "Beachfront estates and gated villas on the most famous stretch of the Costa del Sol, minutes from Puerto Banús and the old town.", profile: "Beachfront villas · Gated estates · Year-round lifestyle" },
  { name: "Nueva Andalucía", subtitle: "The Golf Valley", narrative: "Contemporary villas and apartments surrounded by championship golf courses, just above Puerto Banús.", profile: "Golf-front villas · Modern apartments · Family living" },
  { name: "Benahavís", subtitle: "Hillside Privacy", narrative: "Some of the coast's most private gated communities, with sea and mountain views and large plots.", profile: "Gated communities · Large plots · Sea & mountain views" },
  { name: "Estepona & Sotogrande", subtitle: "The Western Costa del Sol", narrative: "New beachfront developments in Estepona and the polo, marina and golf lifestyle of Sotogrande.", profile: "New builds · Marina & golf · Beachfront" },
  { name: "Madrid", subtitle: "Salamanca, Chamberí & La Moraleja", narrative: "Classic apartments in the capital's finest districts and family villas in the leafy northern suburbs.", profile: "Period apartments · Prime districts · Family villas" },
  { name: "Barcelona", subtitle: "Eixample, Pedralbes & the Coast", narrative: "Modernist apartments in the city centre, villas in the upper districts and homes along the Maresme coast.", profile: "Modernist apartments · Upper districts · Coastal homes" },
];

function SpainArt({ index }) {
  const hues = ["#2E5C7A", "#3B6B5A", "#7A4E2E", "#2E4A7A", "#5A3B6B", "#6B5A3B"];
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sky${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset="1" stopColor={hues[index % hues.length]} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#sky${index})`} />
      <circle cx={300 - index * 25} cy="80" r="34" fill="#D4AF37" opacity="0.35" />
      <path d="M0 160 L70 115 L130 140 L200 100 L270 150 L340 120 L400 145 L400 220 L0 220 Z" fill="#0a0a0a" opacity="0.65" />
      <path d="M0 185 Q100 175 200 186 T400 180 L400 220 L0 220 Z" fill="#0a0a0a" />
      <path d="M40 182 Q120 176 200 184" stroke="#D4AF37" strokeOpacity="0.4" fill="none" />
    </svg>
  );
}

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
            Where Helaleh works: the most sought-after addresses in Spain and Dubai, from the Costa del Sol, Madrid and Barcelona to Palm Jumeirah and Emirates Hills.
          </p>
        </motion.div>
      </section>

      {/* Spain */}
      <section className="px-4 md:px-12 max-w-[1440px] mx-auto">
        <p className="text-[#d4af37] text-xs uppercase tracking-[0.3em] mb-2 px-2">Spain</p>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-10 px-2">Costa del Sol, Madrid &amp; Barcelona</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {spainEnclaves.map((e, index) => (
            <Link key={e.name} href="/consultation">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="relative overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/30 transition-colors duration-500 cursor-pointer flex flex-col h-full group"
                data-testid={`card-spain-enclave-${index}`}
              >
                <div className="w-full h-44 overflow-hidden relative"><SpainArt index={index} /></div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-serif text-white mb-2">{e.name}</h3>
                  <p className="text-[#d4af37] text-xs uppercase tracking-widest mb-4">{e.subtitle}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">{e.narrative}</p>
                  <div className="mt-auto pt-6 border-t border-white/5">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-2">Profile</p>
                    <p className="text-[#d4af37]/80 text-sm">{e.profile}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-12 max-w-[1440px] mx-auto mt-24">
        <p className="text-[#d4af37] text-xs uppercase tracking-[0.3em] mb-2 px-2">Dubai</p>
        <h2 className="font-serif text-3xl md:text-4xl text-white px-2">Dubai's Prime Communities</h2>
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
