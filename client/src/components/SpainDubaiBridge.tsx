import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowLeftRight, Check } from "lucide-react";
import { FlagSpain, FlagUAE } from "@/components/Flags";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: "easeOut" },
};

const paths = [
  {
    flag: "es",
    eyebrow: "From the Gulf to Spain",
    title: "Buying in Spain",
    intro:
      "For UAE and GCC residents looking at the Costa del Sol, Madrid or Barcelona — a second home, a family base in Europe or a long-term investment.",
    points: [
      "NIE tax number, Spanish bank account and an independent lawyer arranged before you commit",
      "Resale homes pay regional transfer tax (7% in Andalusia, 6% in Madrid); new builds pay 10% VAT plus stamp duty",
      "Viewings in person or by live video, and signing by power of attorney if you can't travel",
      "Buying property no longer grants Spanish residency on its own — we connect you with immigration lawyers for the right visa",
    ],
    areas: ["Marbella Golden Mile", "Nueva Andalucía", "Benahavís", "Estepona", "Sotogrande", "Madrid", "Barcelona"],
  },
  {
    flag: "ae",
    eyebrow: "From Europe to Dubai",
    title: "Investing in Dubai",
    intro:
      "For Spanish and European buyers who want growth, rental income and a residency option in one of the world's most dynamic cities.",
    points: [
      "10-year UAE Golden Visa with property worth AED 2M (about €470K) or more — ready, off-plan or mortgaged",
      "No personal income tax in the UAE",
      "4% Dubai Land Department transfer fee, usually paid by the buyer",
      "Developer payment plans on new launches, with the purchase managed remotely",
    ],
    areas: ["Palm Jumeirah", "Downtown Dubai", "Dubai Hills Estate", "Emirates Hills", "Dubai Marina", "Business Bay"],
  },
];

export default function SpainDubaiBridge() {
  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] border-t border-white/5" id="spain-dubai" data-testid="spain-dubai-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div {...reveal} className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium">Two Markets · One Advisor</p>
          <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight">
            <span className="inline-flex items-center gap-3 whitespace-nowrap">
              <FlagSpain className="w-8 h-[22px] md:w-10 md:h-7 rounded-[3px] ring-1 ring-white/15 shadow-md" /> Spain
            </span>
            <span className="inline-block align-middle mx-3 text-[#D4AF37]"><ArrowLeftRight size={30} /></span>
            <span className="inline-flex items-center gap-3 whitespace-nowrap">
              Dubai <FlagUAE className="w-8 h-[22px] md:w-10 md:h-7 rounded-[3px] ring-1 ring-white/15 shadow-md" />
            </span>
          </h2>
          <p className="text-gray-400 mt-5 text-sm md:text-base leading-relaxed">
            Based in Spain and active in Dubai, Helaleh works with buyers in both markets — and with the families
            and investors who move between them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px_1fr] xl:grid-cols-[1fr_300px_1fr] gap-8 lg:gap-8 items-stretch">
          {/* Helaleh portrait: centre column on desktop, first on mobile */}
          <motion.div
            {...reveal}
            className="order-first lg:order-none lg:col-start-2 lg:row-start-1 flex flex-col items-center justify-center"
            data-testid="bridge-portrait"
          >
            <div className="relative w-56 sm:w-64 lg:w-full aspect-[9/16] max-h-[560px] rounded-t-full rounded-b-2xl overflow-hidden border border-[#D4AF37]/40 shadow-[0_30px_60px_-30px_rgba(212,175,55,0.35)]">
              <img src="/helaleh-bridge.jpg" alt="Helaleh, real estate advisor in Spain and Dubai" className="w-full h-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-0 text-center px-4">
                <p className="font-serif text-2xl text-white">Helaleh</p>
                <p className="text-[#D4AF37] text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.25em] uppercase mt-1 whitespace-nowrap">Based in Spain · Active in Dubai</p>
              </div>
            </div>
          </motion.div>
          {paths.map((p, i) => (
            <motion.div
              key={p.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.12 }}
              className={`p-8 md:p-10 bg-[#111111] border border-[#d4af37]/25 rounded-xl flex flex-col lg:row-start-1 ${i === 0 ? "lg:col-start-1" : "lg:col-start-3"}`}
              data-testid={`bridge-card-${i}`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="text-[#D4AF37] text-[11px] tracking-[0.25em] uppercase font-bold pt-1">{p.eyebrow}</p>
                {p.flag === "es" ? (
                  <FlagSpain className="w-14 h-[38px] md:w-16 md:h-11 rounded-md ring-1 ring-white/15 shadow-lg shrink-0" />
                ) : (
                  <FlagUAE className="w-14 h-[38px] md:w-16 md:h-11 rounded-md ring-1 ring-white/15 shadow-lg shrink-0" />
                )}
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">{p.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-8">{p.intro}</p>
              <ul className="space-y-4 mb-8">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm text-white/80 leading-relaxed">
                    <Check size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6 border-t border-white/5">
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-3">Where we work</p>
                <div className="flex flex-wrap gap-2">
                  {p.areas.map((a) => (
                    <span key={a} className="px-3 py-1.5 text-xs text-white/70 border border-white/10 rounded-full">{a}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal} className="mt-12 flex flex-col items-center gap-4 text-center">
          <Link href="/consultation">
            <span className="inline-flex items-center gap-3 px-8 py-4 border border-[#D4AF37]/60 text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-bold rounded-md cursor-pointer hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors">
              Plan a Cross-Border Purchase <ArrowRight size={14} />
            </span>
          </Link>
          <p className="text-white/30 text-[11px] max-w-xl leading-relaxed">
            General information, not legal or tax advice. Taxes and visa rules change; your lawyer will confirm the
            figures for your purchase.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
