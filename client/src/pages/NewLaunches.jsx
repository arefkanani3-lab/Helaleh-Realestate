import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";

const exclusiveLaunches = [
  {
    id: 1,
    name: "The Dorchester Collection",
    developer: "OMNIYAT",
    scarcity: "Only 14 Sky Palaces Remaining",
    price: "From AED 15M",
    status: "VIP ALLOCATION",
    monogram: "O",
    image: "https://images.unsplash.com/photo-1541339905195-03f899a5c76b?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 2,
    name: "Bugatti Residences",
    developer: "BINGHATTI",
    scarcity: "By Exclusive Invitation Only",
    price: "From AED 20M",
    status: "ACCEPTING EOIs",
    monogram: "B",
    image: "https://images.unsplash.com/photo-1600607687940-467f4b6357bd?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 3,
    name: "Baccarat Residences",
    developer: "SHAMAL",
    scarcity: "Limited Pre-Market Access",
    price: "From AED 12M",
    status: "PRIVATE PREVIEW",
    monogram: "S",
    image: "https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 4,
    name: "The Oasis Mansions",
    developer: "EMAAR",
    scarcity: "Ultra-Prime Waterfront Estates",
    price: "From AED 18M",
    status: "WAITLIST OPEN",
    monogram: "E",
    image: "https://images.unsplash.com/photo-1600566753190-17f0bcd2a6c4?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 5,
    name: "Cavalli Estates",
    developer: "DAMAC",
    scarcity: "Branded Architectural Masterpiece",
    price: "From AED 10M",
    status: "VIP ALLOCATION",
    monogram: "D",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 6,
    name: "Bulgari Lighthouse",
    developer: "MERAAS",
    scarcity: "The Apex of Jumeira Bay Island",
    price: "From AED 35M",
    status: "INVITATION ONLY",
    monogram: "M",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 7,
    name: "Como Residences",
    developer: "NAKHEEL",
    scarcity: "Sky Mansions on Palm Jumeirah",
    price: "From AED 22M",
    status: "ACCEPTING EOIs",
    monogram: "N",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 8,
    name: "Six Senses Residences",
    developer: "SELECT GROUP",
    scarcity: "Ultimate Wellness Mansions",
    price: "From AED 14M",
    status: "LIMITED INVENTORY",
    monogram: "SG",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 9,
    name: "Pagani Tower",
    developer: "DAR GLOBAL",
    scarcity: "Futuristic Hyper-Tower",
    price: "From AED 9M",
    status: "PRIVATE PREVIEW",
    monogram: "DG",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 10,
    name: "Casa Canal",
    developer: "AHS PROPERTIES",
    scarcity: "Water-Canal Trophy Assets",
    price: "From AED 25M",
    status: "VIP ALLOCATION",
    monogram: "A",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=2000"
  }
];

function Section({ project, isFirst }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="h-screen w-full relative overflow-hidden snap-start flex items-center justify-center">
      {/* Background Image with Parallax/Zoom */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center brightness-[0.3]"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="border border-[#d4af37] text-[#d4af37] text-[10px] tracking-[0.4em] uppercase px-6 py-2 mb-8 inline-block rounded-full backdrop-blur-sm bg-black/20">
            {project.status}
          </div>
          
          <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-5 py-2 mb-6 mx-auto w-fit">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#d4af37] to-[#aa8c2c] flex items-center justify-center text-black text-xs font-serif font-bold shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              {project.monogram}
            </div>
            <span className="text-gray-300 tracking-[0.2em] uppercase text-xs">Curated from {project.developer}</span>
          </div>
          
          <h2 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight tracking-tight">
            {project.name}
          </h2>
          
          <p className="text-white/70 text-lg md:text-2xl font-light mb-12 tracking-wide max-w-2xl mx-auto italic">
            {project.scarcity} • {project.price}
          </p>
          
          <button 
            className="group relative px-10 py-5 overflow-hidden rounded-full transition-all duration-500 hover:scale-105 active:scale-95"
            data-testid={`button-request-allocation-${project.id}`}
          >
            <div className="absolute inset-0 border border-[#d4af37]/50 rounded-full group-hover:border-[#d4af37] transition-colors" />
            <div className="absolute inset-0 bg-[#d4af37]/0 group-hover:bg-[#d4af37]/5 transition-colors" />
            <span className="relative text-[#d4af37] text-xs tracking-[0.3em] uppercase font-bold">
              REQUEST ALLOCATION
            </span>
          </button>
        </motion.div>
      </div>

      {isFirst && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase font-light">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} strokeWidth={1} />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default function NewLaunches() {
  return (
    <main className="h-screen w-full bg-[#0a0a0a] overflow-y-auto snap-y snap-mandatory scroll-smooth hide-scrollbar">
      {exclusiveLaunches.map((project, index) => (
        <Section 
          key={project.id} 
          project={project} 
          isFirst={index === 0}
        />
      ))}
    </main>
  );
}
