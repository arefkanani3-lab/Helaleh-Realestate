import { useState, useEffect, useRef } from "react";
import SpainDubaiBridge from "@/components/SpainDubaiBridge";
import PrivateListingsCTA from "@/components/PrivateListingsCTA";
import { useFxRates, priceLines, DISPLAY_CURRENCIES, DEFAULT_CURRENCY, qualifiesForGoldenVisa, formatArea, propertyMarket, type Currency } from "@/lib/currency";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Bed, Bath, Maximize, ChevronRight, Loader2, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import type { Property, Community, HomeCommunity } from "@shared/schema";
import AILifestyleModal from "@/components/AILifestyleModal";

function formatPrice(price: number, currency: string = "AED"): string {
  if (price >= 1000000) return `${currency} ${(price / 1000000).toFixed(1)}M`;
  return `${currency} ${price.toLocaleString()}`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const typewriterPhrases = [
  "Sea-view villas on the Costa del Sol...",
  "Dubai off-plan with developer payment plans...",
  "From the Gulf to Spain, from Europe to Dubai...",
  "Private shortlists in Marbella, Madrid and Dubai...",
];

const marketPulseItems = [
  { emoji: "🇪🇸", text: "Spain: Marbella · Madrid · Barcelona" },
  { emoji: "🇦🇪", text: "Dubai: Palm · Downtown · Dubai Hills" },
  { emoji: "✈️", text: "Gulf → Spain · Europe → Dubai" },
  { emoji: "🛂", text: "Dubai Golden Visa from AED 2M (≈ €470K)" },
  { emoji: "🔑", text: "Private shortlists on request" },
];

function TypewriterText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = typewriterPhrases[phraseIndex];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentPhrase.length) {
          setCharIndex((c) => c + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((p) => (p + 1) % typewriterPhrases.length);
        }
      }
    }, isDeleting ? 25 : 45);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentPhrase]);

  return (
    <span className="text-white/30 text-xs tracking-wide" data-testid="text-typewriter">
      {currentPhrase.substring(0, charIndex)}
      <span className="inline-block w-px h-3 bg-[#D4AF37]/60 ml-0.5 animate-pulse align-middle" />
    </span>
  );
}

function MarketPulse() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % marketPulseItems.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-6 overflow-hidden" data-testid="market-pulse">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-white/35 text-xs md:text-sm italic tracking-wide text-center"
        >
          <span className="mr-2">{marketPulseItems[index].emoji}</span>
          {marketPulseItems[index].text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const helalehReveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
  }
};

const helalehHeaderReveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
  }
};

const viewportConfig = { once: true, margin: "-100px" };

function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center bg-[#0a0a0a]" data-testid="hero-section">
      {/* Cinematic Video Background */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full z-0 bg-[#0a0a0a]"
      >
        <video
          key={isMobile ? "mobile" : "desktop"}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src={isMobile ? "/Phone_burjkhalifa.mp4" : "/Desktop_burjkhalifa.mp4"} type="video/mp4" />
        </video>
        {/* Gradients for readability */}
        <div className="absolute inset-0 w-full h-full z-[1] bg-gradient-to-t from-black/95 via-black/40 to-black/60" />
        <div className="absolute inset-0 w-full h-full z-[1] bg-gradient-to-b from-black/40 via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 flex flex-col justify-between h-full w-full min-h-[100dvh] pb-10">
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-24">
            <motion.div
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center text-center"
            >
              <motion.p
                custom={1}
                variants={fadeUp}
                className="text-[#D4AF37] text-[10px] md:text-xs tracking-[0.4em] uppercase mb-8 font-medium"
              >
                Luxury Real Estate · Spain &amp; Dubai
              </motion.p>

              <motion.h1
                custom={2}
                variants={fadeUp}
                className="font-serif text-4xl md:text-6xl lg:text-[5.5rem] text-white leading-[1.05] mb-6 max-w-4xl"
              >
                Beyond Luxury.
                <br />
                <span className="bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] bg-clip-text text-transparent">
                  Perfectly Matched.
                </span>
              </motion.h1>

              <motion.p
                custom={3}
                variants={fadeUp}
                className="text-white/50 text-base md:text-lg max-w-xl mb-12 leading-relaxed"
              >
                Homes and investments in Spain and Dubai, and the bridge between them, matched to the way you want to live.
              </motion.p>

              <motion.div
                custom={4}
                variants={fadeUp}
                className="flex flex-col items-center gap-4"
              >
                <button
                  onClick={() => setShowAIModal(true)}
                  className="group relative px-10 py-4 md:px-14 md:py-5 bg-white/[0.04] backdrop-blur-2xl rounded-xl border border-[#D4AF37]/30 animate-breathe-glow cursor-pointer transition-all duration-500 hover:bg-white/[0.08] hover:scale-[1.02]"
                  data-testid="button-ai-lifestyle-match"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles size={18} className="text-[#D4AF37]" />
                    <span className="text-white text-sm md:text-base tracking-[0.15em] uppercase font-medium">
                      AI Lifestyle Match
                    </span>
                  </div>
                </button>

                <div className="h-5 flex items-center">
                  <TypewriterText />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <AILifestyleModal isOpen={showAIModal} onClose={() => setShowAIModal(false)} />

        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-auto px-6 md:px-12 lg:px-24"
        >
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-5">
              <MarketPulse />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-0 w-full md:w-auto">
                <div className="bg-white/[0.04] backdrop-blur-xl rounded-xl border border-white/[0.06] flex flex-col sm:flex-row items-center divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] w-full sm:w-auto">
                  {[
                    { value: "Spain & Dubai", label: "Two Markets, One Advisor" },
                    { value: "EUR · USD", label: "Prices in Your Currency" },
                    { value: "Search to Keys", label: "End-to-End Service" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="px-6 md:px-8 py-3 md:py-4 text-center sm:text-left w-full sm:w-auto"
                      data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      <p className="text-white text-lg md:text-xl font-serif leading-none">{stat.value}</p>
                      <p className="text-white/30 text-[10px] tracking-[0.12em] uppercase mt-1.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#featured"
                className="text-white/40 text-xs tracking-[0.15em] uppercase flex items-center gap-2 transition-colors hover:text-white/70 group"
                data-testid="link-scroll-down"
              >
                Explore
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DubaiAdvantage() {
  const [investment, setInvestment] = useState(500000);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: fx } = useFxRates();

  // Investment entered in euros. Golden Visa threshold is AED 2M (converted at the live rate).
  const aedPerEur = fx?.rates.AED ?? 4.25;
  const goldenVisaEur = 2_000_000 / aedPerEur;
  const rentalYield = investment * 0.07;
  const isGoldenVisaUnlocked = investment >= goldenVisaEur;

  const formatCurrency = (val: number) =>
    `€ ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(val)}`;

  return (
    <section ref={sectionRef} className="py-24 bg-[#0a0a0a] border-y border-white/5" data-testid="dubai-advantage-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={helalehHeaderReveal}
            className="font-serif text-3xl md:text-5xl text-white mb-4"
          >
            Calculate Your Advantage
          </motion.h2>
          <motion.p 
            variants={helalehReveal}
            className="text-[#8E8E93] text-sm md:text-base tracking-wide mb-12"
          >
            Adjust your investment to see your projected returns, tax savings, and visa eligibility in real-time.
          </motion.p>

          <motion.div variants={helalehReveal} className="max-w-2xl mx-auto mb-20 px-4">
            <div className="flex justify-between items-end mb-6">
              <span className="text-[#8E8E93] text-xs uppercase tracking-[0.2em]">Investment Amount</span>
              <span className="text-3xl font-serif text-[#D4AF37]">{formatCurrency(investment)}</span>
            </div>
            <input 
              type="range" 
              min="250000" 
              max="25000000" 
              step="50000" 
              value={investment}
              onChange={(e) => setInvestment(parseInt(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between mt-4 text-[10px] text-white/30 uppercase tracking-widest">
              <span>€ 250K</span>
              <span>€ 25M</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.div
            variants={helalehReveal}
            className="group relative p-8 bg-white/[0.02] border border-[#D4AF37]/20 rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.15)] hover:bg-white/[0.04]"
          >
            <div className="text-2xl md:text-3xl font-serif text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-500">
              ≈ {formatCurrency(rentalYield)} / yr
            </div>
            <h3 className="text-white text-xs font-bold tracking-wider uppercase mb-3 text-[#D4AF37]">
              Exceptional Rental Yields
            </h3>
            <p className="text-[#8E8E93] text-sm leading-relaxed">
              Indicative rental income at 7% gross; returns typically range 6-8% and vary by community.
            </p>
          </motion.div>

          <motion.div
            variants={helalehReveal}
            className="group relative p-8 bg-white/[0.02] border border-[#D4AF37]/20 rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.15)] hover:bg-white/[0.04]"
          >
            <div className="text-2xl md:text-3xl font-serif text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-500">
              0% Income Tax
            </div>
            <h3 className="text-white text-xs font-bold tracking-wider uppercase mb-3 text-[#D4AF37]">
              Tax-Free Environment
            </h3>
            <p className="text-[#8E8E93] text-sm leading-relaxed">
              No personal income tax and no annual property tax in the UAE. A one-off 4% DLD transfer fee applies.
            </p>
          </motion.div>

          <motion.div
            variants={helalehReveal}
            className="group relative p-8 bg-white/[0.02] border border-[#D4AF37]/20 rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.15)] hover:bg-white/[0.04]"
          >
            <div className={`text-2xl md:text-3xl font-serif mb-4 transition-colors duration-500 ${isGoldenVisaUnlocked ? "text-green-400" : "text-white/30"}`}>
              {isGoldenVisaUnlocked ? "Golden Visa: UNLOCKED 🔓" : "Golden Visa: LOCKED 🔒"}
            </div>
            <h3 className={`text-xs font-bold tracking-wider uppercase mb-3 transition-colors duration-500 ${isGoldenVisaUnlocked ? "text-green-400" : "text-[#D4AF37]"}`}>
              Residency Status
            </h3>
            <p className="text-[#8E8E93] text-sm leading-relaxed">
              10-year UAE residency for your family with property from AED 2M (≈ {formatCurrency(Math.round(goldenVisaEur / 1000) * 1000)}).
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedSection() {
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);
  const { data: fx } = useFxRates();
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showModal, setShowModal] = useState(false);

  const { data: featured, isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });
  const featuredProperties = (featured || []).slice().sort(
    (a, b) => new Date((b as any).createdAt || (b as any).created_at || 0).getTime() - new Date((a as any).createdAt || (a as any).created_at || 0).getTime()
  );
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const maxIndex = Math.max(0, featuredProperties.length - 3);

  const getPrice = (property: Property) =>
    priceLines(property.price, property.currency, currency, fx);

  return (
    <section id="featured" className="py-24 md:py-32 bg-[#0a0a0a]" data-testid="featured-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <motion.p 
              variants={helalehReveal}
              className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
            >
              Curated Selection
            </motion.p>
            <motion.h2 
              variants={helalehHeaderReveal}
              className="font-serif text-3xl md:text-5xl text-white leading-tight"
            >
              Featured Exclusives
            </motion.h2>
          </div>
          <motion.div variants={helalehReveal} className="flex flex-col items-end gap-4">
            <div className={`flex bg-white/5 p-1 rounded-lg border border-white/10 backdrop-blur-sm ${featuredProperties.length === 0 ? "hidden" : ""}`}>
              {DISPLAY_CURRENCIES.map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-4 py-1.5 rounded-md text-[10px] tracking-widest uppercase font-medium transition-all ${
                    currency === curr
                      ? "bg-[#D4AF37] text-[#1A1A1A] shadow-lg"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
            <p className="text-white/40 text-sm max-w-md leading-relaxed text-right">
              Hand-picked residences on the Spanish coast, in Madrid and Barcelona, and at Dubai's most prestigious addresses.
            </p>
          </motion.div>
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20" data-testid="loading-featured">
            <Loader2 size={32} className="text-[#D4AF37] animate-spin" />
          </div>
        ) : featuredProperties.length === 0 ? (
          <PrivateListingsCTA market="all" />
        ) : (
          <div className="relative">
            <button
              onClick={() => setFeaturedIndex((v) => Math.max(0, v - 1))}
              disabled={featuredIndex === 0}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/10 text-white disabled:opacity-30"
              data-testid="button-featured-left"
            >
              ‹
            </button>
            <button
              onClick={() => setFeaturedIndex((v) => Math.min(maxIndex, v + 1))}
              disabled={featuredIndex === maxIndex}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/10 text-white disabled:opacity-30"
              data-testid="button-featured-right"
            >
              ›
            </button>
            <div className="overflow-hidden px-0 md:px-12">
              <div
                className="flex gap-5 md:gap-6 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${featuredIndex * (typeof window !== "undefined" && window.innerWidth < 768 ? 100 : 100 / 3)}%)` }}
              >
                {featuredProperties.map((property) => (
              <motion.div key={property.id} variants={helalehReveal} className="min-w-full md:min-w-0 md:flex-[0_0_calc(33.333%-1rem)]">
                <div className="group cursor-pointer relative">
                  <Link href={`/properties/${property.slug}`}>
                    <div
                      className="relative aspect-[4/3] md:aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#1a1a1a] border border-[#D4AF37]/10"
                      data-testid={`card-property-${property.id}`}
                    >
                      <img
                        src={property.images?.[0] || "/helaleh-logo-transparent.png"}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Golden Visa Badge — Dubai properties worth AED 2M or more */}
                      {qualifiesForGoldenVisa(property) && (
                        <div className="absolute top-4 right-4 z-20">
                          <div className="px-3 py-1.5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] rounded-full shadow-xl border border-white/20 flex items-center gap-1.5">
                            <Sparkles size={10} className="text-[#1A1A1A]" />
                            <span className="text-[#1A1A1A] text-[9px] font-bold tracking-wider uppercase">Golden Visa Eligible</span>
                          </div>
                        </div>
                      )}

                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-md text-white text-xs tracking-[0.1em] uppercase border border-white/20" data-testid={`text-status-${property.id}`}>
                          {property.status}
                        </span>
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-serif text-xl mb-1" data-testid={`text-title-${property.id}`}>{property.title}</p>
                        <p className="text-white/60 text-xs tracking-wide">{property.community}</p>
                      </div>

                    </div>
                  </Link>

                  <div className="px-1 pb-2 md:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <p className="text-white font-serif text-xl leading-tight" data-testid={`text-price-${property.id}`}>
                          {getPrice(property).main}
                        </p>
                        {getPrice(property).sub && (
                          <p className="text-white/35 text-xs mt-1" data-testid={`text-price-local-${property.id}`}>{getPrice(property).sub}</p>
                        )}
                      </div>
                      <span className="text-white/40 text-xs tracking-[0.1em] uppercase whitespace-nowrap">{property.type}</span>
                    </div>

                    <div className="relative min-h-10">
                      {/* Standard Specs */}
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
                          <span className="text-sm">{formatArea(property.sqft, propertyMarket(property))}</span>
                        </div>
                      </div>

                      {/* Investment Stats */}
                      <div className="absolute inset-0 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                        <div className="flex items-center gap-4 flex-wrap">
                          <div className="flex flex-col">
                            <span className="text-[9px] text-[#D4AF37] uppercase tracking-tighter font-bold">Market</span>
                            <span className="text-sm text-white font-medium">{propertyMarket(property)}</span>
                          </div>
                          <div className="w-px h-6 bg-white/10" />
                          <div className="flex flex-col">
                            <span className="text-[9px] text-[#D4AF37] uppercase tracking-tighter font-bold">Price</span>
                            <span className="text-sm text-white font-medium">{priceLines(property.price, property.currency, "EUR", fx).main}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: Math.max(1, maxIndex + 1) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setFeaturedIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full ${featuredIndex === index ? "bg-[#D4AF37]" : "bg-white/20"}`}
                  data-testid={`button-featured-dot-${index}`}
                />
              ))}
            </div>
            <div className="mt-12 flex flex-col items-center justify-center gap-2">
              <Link
                href="/collection"
                className="group inline-flex items-center justify-center px-10 py-4 border border-[#D4AF37]/60 text-[#D4AF37] text-xs tracking-[0.35em] uppercase font-medium rounded-sm transition-all duration-500 hover:bg-[#D4AF37] hover:text-[#0a0a0a] hover:border-[#D4AF37] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)]"
                data-testid="button-explore-all-properties"
              >
                Explore All Properties
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* VIP Concierge Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-[#0B0B0B] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.15)]"
            >
              <div className="p-8 md:p-12 text-center">
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-[#D4AF37]/20">
                  <Sparkles className="text-[#D4AF37]" size={32} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">VIP Concierge Service</h3>
                <p className="text-white/50 text-sm md:text-base mb-10 max-w-sm mx-auto">
                  How would you prefer to arrive for your exclusive viewing of {selectedProperty?.title}?
                </p>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { title: "Rolls-Royce Chauffeur", icon: "✨" },
                    { title: "Helicopter Transfer", icon: "🚁" },
                    { title: "Private Yacht", icon: "🛥️" },
                  ].map((option) => (
                    <button
                      key={option.title}
                      onClick={() => setShowModal(false)}
                      className="group flex items-center justify-between p-5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{option.icon}</span>
                        <span className="text-white text-sm font-medium tracking-wide">{option.title}</span>
                      </div>
                      <ChevronRight size={18} className="text-white/20 group-hover:text-[#D4AF37] transition-colors" />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="mt-10 text-white/30 text-[10px] uppercase tracking-[0.2em] hover:text-white transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

const countryCodes = [
  { name: "Afghanistan", code: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "+213", flag: "🇩🇿" },
  { name: "Andorra", code: "+376", flag: "🇦🇩" },
  { name: "Angola", code: "+244", flag: "🇦🇴" },
  { name: "Antigua and Barbuda", code: "+1-268", flag: "🇦🇬" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Armenia", code: "+374", flag: "🇦🇲" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Azerbaijan", code: "+994", flag: "🇦🇿" },
  { name: "Bahamas", code: "+1-242", flag: "🇧🇸" },
  { name: "Bahrain", code: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "+880", flag: "🇧🇩" },
  { name: "Barbados", code: "+1-246", flag: "🇧🇧" },
  { name: "Belarus", code: "+375", flag: "🇧🇾" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Belize", code: "+501", flag: "🇧🇿" },
  { name: "Benin", code: "+229", flag: "🇧🇯" },
  { name: "Bhutan", code: "+975", flag: "🇧🇹" },
  { name: "Bolivia", code: "+591", flag: "🇧🇴" },
  { name: "Bosnia and Herzegovina", code: "+387", flag: "🇧🇦" },
  { name: "Botswana", code: "+267", flag: "🇧🇼" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Brunei", code: "+673", flag: "🇧🇳" },
  { name: "Bulgaria", code: "+359", flag: "🇧🇬" },
  { name: "Burkina Faso", code: "+226", flag: "🇧🇫" },
  { name: "Burundi", code: "+257", flag: "🇧🇮" },
  { name: "Cabo Verde", code: "+238", flag: "🇨🇻" },
  { name: "Cambodia", code: "+855", flag: "🇰🇭" },
  { name: "Cameroon", code: "+237", flag: "🇨🇲" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Central African Republic", code: "+236", flag: "🇨🇫" },
  { name: "Chad", code: "+235", flag: "🇹🇩" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "Comoros", code: "+269", flag: "🇰🇲" },
  { name: "Congo (Congo-Brazzaville)", code: "+242", flag: "🇨🇬" },
  { name: "Costa Rica", code: "+506", flag: "🇨🇷" },
  { name: "Croatia", code: "+385", flag: "🇭🇷" },
  { name: "Cuba", code: "+53", flag: "🇨🇺" },
  { name: "Cyprus", code: "+357", flag: "🇨🇾" },
  { name: "Czechia (Czech Republic)", code: "+420", flag: "🇨🇿" },
  { name: "Democratic Republic of the Congo", code: "+243", flag: "🇨🇩" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Djibouti", code: "+253", flag: "🇩🇯" },
  { name: "Dominica", code: "+1-767", flag: "🇩🇲" },
  { name: "Dominican Republic", code: "+1-809, +1-829, +1-849", flag: "🇩🇴" },
  { name: "Ecuador", code: "+593", flag: "🇪🇨" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "El Salvador", code: "+503", flag: "🇸🇻" },
  { name: "Equatorial Guinea", code: "+240", flag: "🇬🇶" },
  { name: "Eritrea", code: "+291", flag: "🇪🇷" },
  { name: "Estonia", code: "+372", flag: "🇪🇪" },
  { name: "Eswatini (fmr. 'Swaziland')", code: "+268", flag: "🇸🇿" },
  { name: "Ethiopia", code: "+251", flag: "🇪🇹" },
  { name: "Fiji", code: "+679", flag: "🇫🇯" },
  { name: "Finland", code: "+358", flag: "🇫🇮" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Gabon", code: "+241", flag: "🇬🇦" },
  { name: "Gambia", code: "+220", flag: "🇬🇲" },
  { name: "Georgia", code: "+995", flag: "🇬🇪" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "Ghana", code: "+233", flag: "🇬🇭" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "Grenada", code: "+1-473", flag: "🇬🇩" },
  { name: "Guatemala", code: "+502", flag: "🇬🇹" },
  { name: "Guinea", code: "+224", flag: "🇬🇳" },
  { name: "Guinea-Bissau", code: "+245", flag: "🇬🇼" },
  { name: "Guyana", code: "+592", flag: "🇬🇾" },
  { name: "Haiti", code: "+509", flag: "🇭🇹" },
  { name: "Holy See", code: "+379", flag: "🇻🇦" },
  { name: "Honduras", code: "+504", flag: "🇭🇳" },
  { name: "Hungary", code: "+36", flag: "🇭🇺" },
  { name: "Iceland", code: "+354", flag: "🇮🇸" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Iran", code: "+98", flag: "🇮🇷" },
  { name: "Iraq", code: "+964", flag: "🇮🇶" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Jamaica", code: "+1-876", flag: "🇯🇲" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },
  { name: "Kazakhstan", code: "+7", flag: "🇰🇿" },
  { name: "Kenya", code: "+254", flag: "🇰🇪" },
  { name: "Kiribati", code: "+686", flag: "🇰🇮" },
  { name: "Kuwait", code: "+965", flag: "🇰🇼" },
  { name: "Kyrgyzstan", code: "+996", flag: "🇰🇬" },
  { name: "Laos", code: "+856", flag: "🇱🇦" },
  { name: "Latvia", code: "+371", flag: "🇱🇻" },
  { name: "Lebanon", code: "+961", flag: "🇱🇧" },
  { name: "Lesotho", code: "+266", flag: "🇱🇸" },
  { name: "Liberia", code: "+231", flag: "🇱🇷" },
  { name: "Libya", code: "+218", flag: "🇱🇾" },
  { name: "Liechtenstein", code: "+423", flag: "🇱🇮" },
  { name: "Lithuania", code: "+370", flag: "🇱🇹" },
  { name: "Luxembourg", code: "+352", flag: "🇱🇺" },
  { name: "Madagascar", code: "+261", flag: "🇲🇬" },
  { name: "Malawi", code: "+265", flag: "🇲🇼" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Maldives", code: "+960", flag: "🇲🇻" },
  { name: "Mali", code: "+223", flag: "🇲🇱" },
  { name: "Malta", code: "+356", flag: "🇲🇹" },
  { name: "Marshall Islands", code: "+692", flag: "🇲🇭" },
  { name: "Mauritania", code: "+222", flag: "🇲🇷" },
  { name: "Mauritius", code: "+230", flag: "🇲🇺" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Micronesia", code: "+691", flag: "🇫🇲" },
  { name: "Moldova", code: "+373", flag: "🇲🇩" },
  { name: "Monaco", code: "+377", flag: "🇲🇨" },
  { name: "Mongolia", code: "+976", flag: "🇲🇳" },
  { name: "Montenegro", code: "+382", flag: "🇲🇪" },
  { name: "Morocco", code: "+212", flag: "🇲🇦" },
  { name: "Mozambique", code: "+258", flag: "🇲🇿" },
  { name: "Myanmar (formerly Burma)", code: "+95", flag: "🇲🇲" },
  { name: "Namibia", code: "+264", flag: "🇳🇦" },
  { name: "Nauru", code: "+674", flag: "🇳🇷" },
  { name: "Nepal", code: "+977", flag: "🇳🇵" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Nicaragua", code: "+505", flag: "🇳🇮" },
  { name: "Niger", code: "+227", flag: "🇳🇪" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "North Korea", code: "+850", flag: "🇰🇵" },
  { name: "North Macedonia", code: "+389", flag: "🇲🇰" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Oman", code: "+968", flag: "🇴🇲" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Palau", code: "+680", flag: "🇵🇼" },
  { name: "Palestine State", code: "+970", flag: "🇵🇸" },
  { name: "Panama", code: "+507", flag: "🇵🇦" },
  { name: "Papua New Guinea", code: "+675", flag: "🇵🇬" },
  { name: "Paraguay", code: "+595", flag: "🇵🇾" },
  { name: "Peru", code: "+51", flag: "🇵🇪" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Poland", code: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Qatar", code: "+974", flag: "🇶🇦" },
  { name: "Romania", code: "+40", flag: "🇷🇴" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "Rwanda", code: "+250", flag: "🇷🇼" },
  { name: "Saint Kitts and Nevis", code: "+1-869", flag: "🇰🇳" },
  { name: "Saint Lucia", code: "+1-758", flag: "🇱🇨" },
  { name: "Saint Vincent and the Grenadines", code: "+1-784", flag: "🇻🇨" },
  { name: "Samoa", code: "+685", flag: "🇼🇸" },
  { name: "San Marino", code: "+378", flag: "🇸🇲" },
  { name: "Sao Tome and Principe", code: "+239", flag: "🇸🇹" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Senegal", code: "+221", flag: "🇸🇳" },
  { name: "Serbia", code: "+381", flag: "🇷🇸" },
  { name: "Seychelles", code: "+248", flag: "🇸🇨" },
  { name: "Sierra Leone", code: "+232", flag: "🇸🇱" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Slovakia", code: "+421", flag: "🇸🇰" },
  { name: "Slovenia", code: "+386", flag: "🇸🇮" },
  { name: "Solomon Islands", code: "+677", flag: "🇸🇧" },
  { name: "Somalia", code: "+252", flag: "🇸🇴" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "South Sudan", code: "+211", flag: "🇸🇸" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Sri Lanka", code: "+94", flag: "🇱🇰" },
  { name: "Sudan", code: "+249", flag: "🇸🇩" },
  { name: "Suriname", code: "+597", flag: "🇸🇷" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Syria", code: "+963", flag: "🇸🇾" },
  { name: "Tajikistan", code: "+992", flag: "🇹🇯" },
  { name: "Tanzania", code: "+255", flag: "🇹🇿" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "Timor-Leste", code: "+670", flag: "🇹🇱" },
  { name: "Togo", code: "+228", flag: "🇹🇬" },
  { name: "Tonga", code: "+676", flag: "🇹🇴" },
  { name: "Trinidad and Tobago", code: "+1-868", flag: "🇹🇹" },
  { name: "Tunisia", code: "+216", flag: "🇹🇳" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Turkmenistan", code: "+993", flag: "🇹🇲" },
  { name: "Tuvalu", code: "+688", flag: "🇹🇻" },
  { name: "Uganda", code: "+256", flag: "🇺🇬" },
  { name: "Ukraine", code: "+380", flag: "🇺🇦" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States of America", code: "+1", flag: "🇺🇸" },
  { name: "Uruguay", code: "+598", flag: "🇺🇾" },
  { name: "Uzbekistan", code: "+998", flag: "🇺🇿" },
  { name: "Vanuatu", code: "+678", flag: "🇻🇺" },
  { name: "Venezuela", code: "+58", flag: "🇻🇪" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },
  { name: "Yemen", code: "+967", flag: "🇾🇪" },
  { name: "Zambia", code: "+260", flag: "🇿🇲" },
  { name: "Zimbabwe", code: "+263", flag: "🇿🇼" }
];

function CommunitiesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const { data: allCommunities = [], isLoading } = useQuery<HomeCommunity[]>({
    queryKey: ["/api/home-communities"],
  });

  const communities = allCommunities
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 20);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth * 0.8 : clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] overflow-hidden" data-testid="communities-section">
      <motion.div 
        variants={helalehReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-12 flex items-end justify-between"
      >
        <div>
          <motion.p 
            variants={helalehReveal}
            className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
          >
            Elite Enclaves · Dubai
          </motion.p>
          <motion.h2 
            variants={helalehHeaderReveal}
            className="font-serif text-3xl md:text-5xl text-white leading-tight"
          >
            Prestigious Communities
          </motion.h2>
        </div>
        <motion.div variants={helalehReveal} className="hidden md:flex gap-4">
          <button
            onClick={() => scroll("left")}
            className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
              showLeftArrow ? "opacity-100 hover:border-[#D4AF37] hover:bg-white/5" : "opacity-20 cursor-not-allowed"
            }`}
            disabled={!showLeftArrow}
          >
            <ChevronRight className="rotate-180 text-white" size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
              showRightArrow ? "opacity-100 hover:border-[#D4AF37] hover:bg-white/5" : "opacity-20 cursor-not-allowed"
            }`}
            disabled={!showRightArrow}
          >
            <ChevronRight className="text-white" size={20} />
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={helalehReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="relative group"
      >
        {isLoading ? (
          <div className="flex gap-6 px-6 md:px-12 lg:px-24">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-none w-[280px] md:w-[380px] aspect-[3/4] rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 md:px-12 lg:px-24 pb-8 cursor-grab active:cursor-grabbing"
          >
            {communities.map((community) => (
              <motion.div
                key={community.id}
                className="flex-none w-[280px] md:w-[380px] snap-start"
                whileHover="hover"
              >
                <Link href={`/communities/${community.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group/card border border-white/5 bg-[#1a1a1a]">
                    <motion.img
                      src={community.imageUrl}
                      alt={community.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      variants={{ hover: { scale: 1.1 } }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[#D4AF37] text-[10px] tracking-widest uppercase font-bold">
                          {community.tag}
                        </span>
                        <motion.div variants={{ hover: { x: 5 } }}>
                          <ChevronRight className="text-[#D4AF37]" size={16} />
                        </motion.div>
                      </div>
                      <h3 className="text-white font-serif text-2xl md:text-3xl">
                        {community.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}

function CTASection() {
  const [showVaultModal, setShowVaultModal] = useState(false);
  const [showLifestyleModal, setShowLifestyleModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countryCodes.find(c => c.code === "+971") || countryCodes[0]);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);

  return (
    <section className="relative py-32 md:py-48 overflow-hidden" data-testid="cta-section">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&q=80" 
          alt="Luxury real estate at night" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/90 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={helalehReveal} className="flex justify-center mb-10" data-testid="cta-portrait">
            <div className="relative w-36 md:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-[0_20px_50px_-20px_rgba(212,175,55,0.45)]">
              <img src="/helaleh-contact.jpg" alt="Helaleh" className="w-full h-full object-cover object-top" loading="lazy" />
            </div>
          </motion.div>
          <motion.p variants={helalehReveal} className="text-[#D4AF37] text-[10px] md:text-xs tracking-[0.5em] uppercase mb-6 font-medium">
            Exclusive Access Only
          </motion.p>
          <motion.h2 variants={helalehHeaderReveal} className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
            Your Dream Residence <br />
            <span className="italic text-white/90">Awaits Discovery</span>
          </motion.h2>
          <motion.p variants={helalehReveal} className="text-white/50 text-base md:text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Beyond the public listings lie some of the finest homes in Spain and Dubai. Tell Helaleh what you are looking for and receive a private, off-market shortlist.
          </motion.p>
          
          <motion.div variants={helalehReveal} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="https://wa.me/971502038457"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-white text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-[#25D366]/20 transition-colors"
              data-testid="button-cta-whatsapp"
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366]" /> WhatsApp Helaleh
            </a>
            <button
              onClick={() => setShowVaultModal(true)}
              className="group relative px-10 py-5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-full text-[10px] tracking-[0.2em] uppercase font-bold cursor-pointer transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              data-testid="button-unlock-vault"
            >
              Unlock Off-Market Portfolio
            </button>
          </motion.div>

          <motion.div variants={helalehReveal} className="pt-8 border-t border-white/5 overflow-hidden">
            <p className="text-[#D4AF37]/40 text-[9px] tracking-[0.3em] uppercase mb-12 font-bold">
              LEADING DEVELOPERS IN DUBAI
            </p>
            
            <div className="relative">
              {/* Soft Edge Fades */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
              
              <div className="flex gap-16 md:gap-24 animate-scroll-logos hover:[animation-play-state:paused]">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex gap-16 md:gap-24 items-center whitespace-nowrap">
                    {[
                      "EMAAR", "OMNIYAT", "NAKHEEL", "DAMAC", "MERAAS", 
                      "SOBHA REALTY", "ALDAR", "DUBAI PROPERTIES", "SELECT GROUP", "ELLINGTON"
                    ].map((partner) => (
                      <span 
                        key={partner} 
                        className="text-white/30 font-serif text-xl md:text-2xl tracking-tighter transition-all duration-500 hover:text-[#D4AF37] hover:opacity-100 hover:[text-shadow:0_0_20px_rgba(212,175,55,0.4)] cursor-default"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showVaultModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVaultModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-[#0B0B0B] border border-[#D4AF37]/20 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#D4AF37]/20">
                  <Sparkles className="text-[#D4AF37]" size={28} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-3">The Off-Market Vault</h3>
                <p className="text-white/50 text-sm">Request Access to Unlisted & Ultra-Luxury Properties.</p>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowVaultModal(false); }}>
                <input type="text" placeholder="Full Name" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:border-[#D4AF37]/50 outline-none transition-all" required />
                <input type="email" placeholder="Private Email" className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:border-[#D4AF37]/50 outline-none transition-all" required />
                
                {/* Composite Phone Field */}
                <div className="flex gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                      className="h-full flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white text-sm hover:border-[#D4AF37]/30 transition-all min-w-[110px]"
                    >
                      <span>{selectedCountry.flag}</span>
                      <span>{selectedCountry.code}</span>
                    </button>
                    {isCountryDropdownOpen && (
                      <div className="absolute bottom-full mb-2 left-0 w-64 max-h-60 overflow-y-auto bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl z-[120] no-scrollbar">
                        {countryCodes.map((c) => (
                          <button
                            key={`${c.name}-${c.code}`}
                            type="button"
                            className="w-full flex items-center gap-3 px-4 py-3 text-white text-sm hover:bg-[#D4AF37]/10 transition-colors text-left"
                            onClick={() => {
                              setSelectedCountry(c);
                              setIsCountryDropdownOpen(false);
                            }}
                          >
                            <span>{c.flag}</span>
                            <span className="flex-1 truncate">{c.name}</span>
                            <span className="text-white/40">{c.code}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <input type="tel" placeholder="Phone Number" className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:border-[#D4AF37]/50 outline-none transition-all" required />
                </div>

                {/* Styled Budget Dropdown */}
                <select className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:border-[#D4AF37]/50 outline-none transition-all appearance-none cursor-pointer" required>
                  <option value="" className="bg-[#0a0a0a]">Select Investment Budget</option>
                  <option value="under-1.5m-eur" className="bg-[#0a0a0a]">Up to €1.5M (≈ $1.7M)</option>
                  <option value="1.5-3m-eur" className="bg-[#0a0a0a]">€1.5M – 3M (≈ $1.7M – 3.5M)</option>
                  <option value="3-10m-eur" className="bg-[#0a0a0a]">€3M – 10M (≈ $3.5M – 12M)</option>
                  <option value="10m-plus-eur" className="bg-[#0a0a0a]">€10M+ (≈ $12M+)</option>
                </select>

                <button type="submit" className="w-full py-5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-[10px] tracking-[0.2em] uppercase font-bold mt-4 hover:opacity-90 transition-opacity">
                  Request Private Access
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLifestyleModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLifestyleModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0B0B0B] border border-[#D4AF37]/20 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            >
              <h3 className="font-serif text-3xl text-white text-center mb-10">What is your primary goal?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "High-Yield Investment", icon: "💰", desc: "Capital appreciation & passive income" },
                  { title: "Beachfront Living", icon: "🏖️", desc: "Island lifestyle & ocean views" },
                  { title: "Business Hub", icon: "🏙️", desc: "Downtown energy & connectivity" },
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={() => setShowLifestyleModal(false)}
                    className="group flex flex-col items-center text-center p-8 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all"
                  >
                    <span className="text-4xl mb-6">{item.icon}</span>
                    <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-3">{item.title}</h4>
                    <p className="text-white/40 text-[10px] leading-relaxed">{item.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PrivateOffice() {
  return (
    <section className="py-32 bg-[#0a0a0a] border-t border-white/5" data-testid="private-office-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-24"
        >
          <motion.p 
            variants={helalehReveal}
            className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-6 font-medium"
          >
            The Elite Circle
          </motion.p>
          <motion.h2 
            variants={helalehHeaderReveal}
            className="font-serif text-4xl md:text-6xl text-white mb-6"
          >
            The Private Office
          </motion.h2>
          <motion.p 
            variants={helalehReveal}
            className="text-[#8E8E93] text-sm md:text-lg tracking-wide max-w-2xl mx-auto"
          >
            Personal, discreet advice from the first call to the keys, in Spain and in Dubai.
          </motion.p>
        </motion.div>

        {/* Founder Spotlight */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              variants={helalehReveal}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/5"
            >
              <img 
                src="/helaleh-profile.jpg" 
                alt="Helaleh" 
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
            </motion.div>
            
            <motion.div 
              variants={staggerContainer}
              className="flex flex-col justify-center"
            >
              <motion.p variants={helalehReveal} className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-bold">The Visionary</motion.p>
              <motion.h3 variants={helalehHeaderReveal} className="font-serif text-3xl md:text-5xl text-white mb-2">Helaleh</motion.h3>
              <motion.p variants={helalehReveal} className="text-white/40 text-sm tracking-[0.2em] uppercase mb-10">Founder · Spain &amp; Dubai</motion.p>
              
              <motion.div variants={helalehReveal} className="relative mb-12">
                <span className="absolute -top-10 -left-6 text-9xl text-white/[0.03] font-serif">"</span>
                <p className="text-xl md:text-2xl text-white/80 leading-relaxed italic font-light relative z-10">
                  We don't just sell real estate; we architect generational wealth and legacy. Every transaction is a brick in the foundation of your future.
                </p>
              </motion.div>
              
              <motion.div variants={helalehReveal} className="mt-4">
                <p className="font-serif text-3xl text-[#D4AF37]/80 opacity-60 select-none pointer-events-none italic">
                  Helaleh
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MarketIntelligenceVault() {
  const [status, setStatus] = useState<"idle" | "verifying" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("verifying");
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  const getButtonText = () => {
    if (status === "verifying") return "Verifying Credentials...";
    if (status === "success") return "Report Dispatched to Inbox ✅";
    return "REQUEST PLAYBOOK ACCESS";
  };

  return (
    <section className="py-32 md:py-48 bg-[#0a0a0a] border-t border-white/5 overflow-hidden" data-testid="market-intelligence-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left Column: Copy & Form */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <motion.p variants={helalehReveal} className="text-[#D4AF37] text-[10px] md:text-xs tracking-[0.5em] uppercase mb-6 font-bold">
              STRATEGIC ADVISORY
            </motion.p>
            <motion.h2 variants={helalehHeaderReveal} className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
              The Dubai Wealth <br />
              Playbook
            </motion.h2>
            <motion.p variants={helalehReveal} className="text-white/50 text-base md:text-lg leading-relaxed mb-12 max-w-xl">
              How international buyers structure property purchases in Spain and Dubai: costs, taxes, residency options and timelines, explained in plain language.
            </motion.p>

            <motion.form variants={helalehReveal} onSubmit={handleSubmit} className="space-y-10 max-w-md">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white text-sm md:text-base outline-none transition-all focus:border-[#D4AF37]/60"
                />
              </div>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="director@company.com"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white text-sm md:text-base outline-none transition-all focus:border-[#D4AF37]/60"
                />
              </div>
              <button
                type="submit"
                disabled={status !== "idle"}
                className={`w-full py-5 rounded-full text-[10px] tracking-[0.2em] uppercase font-bold transition-all duration-500 shadow-2xl ${
                  status === "idle" 
                    ? "bg-[#D4AF37] text-[#1A1A1A] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-[1.02]" 
                    : "bg-white/10 text-white/50 cursor-default"
                }`}
              >
                {getButtonText()}
              </button>
            </motion.form>
          </motion.div>

          {/* Right Column: Floating Report Mockup */}
          <motion.div
            variants={helalehReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative flex justify-center items-center"
          >
            {/* Subtle Gold Glow */}
            <div className="absolute inset-0 bg-[#D4AF37]/10 blur-[120px] rounded-full scale-75" />
            
            <div className="relative animate-levitate">
              <div className="relative aspect-[3/4] w-[300px] md:w-[400px] rounded-lg overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-white/10">
                {/* Book Cover Mockup Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] to-black" />
                <div className="absolute inset-0 p-8 flex flex-col justify-between border-l-4 border-[#D4AF37]/40">
                  <div>
                    <Sparkles className="text-[#D4AF37] mb-6" size={32} />
                    <p className="text-white/30 text-[8px] tracking-[0.4em] uppercase mb-2 font-bold">HELALEH PRIVATE OFFICE</p>
                    <h3 className="text-white font-serif text-3xl leading-tight">The Dubai <br />Wealth <br />Playbook</h3>
                  </div>
                  <div>
                    <div className="h-px bg-white/10 mb-4" />
                    <p className="text-[#D4AF37] text-[10px] tracking-widest font-bold">CONFIDENTIAL | 2026</p>
                  </div>
                </div>
                {/* Gold Foil Texture Effect */}
                <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Private Acquisitions",
      description: "Bespoke property search and acquisition for the global elite.",
      href: "/about",
      icon: <Sparkles className="text-[#D4AF37]" size={24} />
    },
    {
      title: "Premium Asset Disposition",
      description: "Strategic exit strategies for high-value real estate portfolios.",
      href: "/services/disposition",
      icon: <ArrowRight className="text-[#D4AF37]" size={24} />
    },
    {
      title: "Strategic Portfolio Advisory",
      description: "Data-driven investment strategies and early off-plan access.",
      href: "/services/advisory",
      icon: <TrendingUp className="text-[#D4AF37]" size={24} />
    },
    {
      title: "Golden Visa & Relocation",
      description: "Seamless white-glove transition and residency acquisition.",
      href: "/services/relocation",
      icon: <ShieldCheck className="text-[#D4AF37]" size={24} />
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5" data-testid="services-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <motion.p 
            variants={helalehReveal}
            className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
          >
            Our Expertise
          </motion.p>
          <motion.h2 
            variants={helalehHeaderReveal}
            className="font-serif text-3xl md:text-5xl text-white"
          >
            Premium Real Estate Services
          </motion.h2>
          <motion.p 
            variants={helalehReveal}
            className="text-gray-400 max-w-2xl mx-auto mt-4 text-sm md:text-base leading-relaxed"
          >
            Beyond standard brokerage. A holistic approach to building and preserving generational wealth.
          </motion.p>
        </motion.div>
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {services.map((service, i) => (
            <Link key={service.title} href={service.href}>
              <motion.div
                variants={helalehReveal}
                className="group p-10 bg-[#111111] border border-[#d4af37]/30 rounded-xl transition-all duration-500 cursor-pointer h-full flex flex-col hover:border-[#d4af37]/80 hover:-translate-y-1 shadow-2xl"
              >
                <div className="mb-8 transition-transform duration-500 group-hover:scale-105">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl text-white mb-6 tracking-wide group-hover:text-[#D4AF37] transition-colors">{service.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-10 flex-1 font-light italic">{service.description}</p>
                <div className="flex items-center gap-3 text-[#D4AF37] text-[11px] tracking-[0.25em] uppercase font-bold mt-auto border-t border-[#d4af37]/10 pt-6">
                  Explore Service <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <HeroSection />
      <SpainDubaiBridge />
      <DubaiAdvantage />
      <FeaturedSection />
      <ServicesSection />
      <PrivateOffice />
      <CommunitiesSection />
      <CTASection />
      <MarketIntelligenceVault />
    </div>
  );
}
