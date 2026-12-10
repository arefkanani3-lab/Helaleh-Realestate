import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowLeftRight, Check } from "lucide-react";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: "easeOut" },
};

const paths = [
  {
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
    eyebrow: "From Europe to Dubai",
    title: "Investing in Dubai",
    intro:
      "For Spanish and European buyers who want growth, rental income and a residency option in one of the world's most dynamic cities.",
    points: [
      "10-year UAE Golden Visa with property worth AED 2M or more — ready, off-plan or mortgaged",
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
            Between Spain <span className="inline-block align-middle mx-2 text-[#D4AF37]"><ArrowLeftRight size={30} /></span> and Dubai
          </h2>
          <p className="text-gray-400 mt-5 text-sm md:text-base leading-relaxed">
            Based in Spain and active in Dubai, Helaleh works with buyers in both markets — and with the families
            and investors who move between them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {paths.map((p, i) => (
            <motion.div
              key={p.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.12 }}
              className="p-8 md:p-10 bg-[#111111] border border-[#d4af37]/25 rounded-xl flex flex-col"
              data-testid={`bridge-card-${i}`}
            >
              <p className="text-[#D4AF37] text-[11px] tracking-[0.25em] uppercase font-bold mb-3">{p.eyebrow}</p>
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
