import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

const helalehReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const helalehHeaderReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const viewportConfig = { once: true, margin: "-80px" };

const services = [
  "Professional photography & videography",
  "Targeted digital & social media marketing",
  "Qualified buyer screening",
  "Negotiation handled by experts",
  "Paperwork, NOC, and transfer — managed end to end",
];

export default function Sell() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-testid="sell-hero-section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1800')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/60 to-[#0a0a0a]" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={helalehReveal}
              className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-8 font-medium"
            >
              Helaleh Real Estate — Sell
            </motion.p>
            <motion.h1
              variants={helalehHeaderReveal}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-[1.05] max-w-4xl mx-auto"
            >
              Sell Your Property With Confidence.
            </motion.h1>
            <motion.p
              variants={helalehReveal}
              className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed"
            >
              From listing to closing — we handle everything, so you don't have to.
            </motion.p>
            <motion.div variants={helalehReveal}>
              <Link href="/contact">
                <button
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#0a0a0a] text-[11px] tracking-[0.25em] uppercase font-bold rounded-none transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                  data-testid="button-hero-valuation"
                >
                  Get a Free Property Valuation
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="w-px h-16 bg-gradient-to-b from-[#D4AF37]/60 to-transparent mx-auto"
          />
        </div>
      </section>

      {/* ─── SELLING, SIMPLIFIED ──────────────────────────────── */}
      <section
        className="py-36 md:py-48 border-t border-white/[0.06]"
        data-testid="sell-simplified-section"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <motion.p
                variants={helalehReveal}
                className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-6 font-medium"
              >
                Selling, Simplified
              </motion.p>
              <motion.h2
                variants={helalehHeaderReveal}
                className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-10"
              >
                You focus on what's next. We handle the rest.
              </motion.h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <motion.p
                variants={helalehReveal}
                className="text-white/50 text-base md:text-lg leading-relaxed"
              >
                Whether you're a homeowner ready to move on or an investor optimizing your portfolio, selling in Spain or Dubai demands more than just listing a property. It demands strategy, presence, and relentless follow-through. That's exactly what we bring.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── WHAT FULL-SERVICE MEANS ──────────────────────────── */}
      <section
        className="py-36 md:py-48 bg-[#0d0d0d] border-t border-white/[0.06]"
        data-testid="sell-full-service-section"
      >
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
              What Full-Service Means
            </motion.p>
            <motion.h2
              variants={helalehHeaderReveal}
              className="font-serif text-4xl md:text-6xl text-white leading-[1.1]"
            >
              Everything. Done.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05]"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={helalehReveal}
                className="bg-[#0d0d0d] p-10 flex items-start gap-5 group hover:bg-[#111111] transition-colors duration-300"
                data-testid={`sell-service-item-${i}`}
              >
                <CheckCircle2
                  size={20}
                  className="text-[#D4AF37] mt-0.5 shrink-0"
                />
                <p className="text-white/70 text-[15px] leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {service}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={helalehReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-16 text-center"
          >
            <p className="text-white/25 text-sm italic leading-relaxed max-w-2xl mx-auto">
              "No handoffs. No gaps. One team, one point of contact, zero stress."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── WHO WE WORK WITH ─────────────────────────────────── */}
      <section
        className="py-36 md:py-48 border-t border-white/[0.06] overflow-hidden"
        data-testid="sell-who-section"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="order-2 lg:order-1"
            >
              <motion.p
                variants={helalehReveal}
                className="text-white/25 text-base md:text-lg leading-relaxed"
              >
                Selling your family home or offloading an investment unit — the standard we deliver doesn't change. Every client gets the same senior-level attention, market insight, and drive to close at the best price.
              </motion.p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="order-1 lg:order-2"
            >
              <motion.p
                variants={helalehReveal}
                className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-6 font-medium"
              >
                Who We Work With
              </motion.p>
              <motion.h2
                variants={helalehHeaderReveal}
                className="font-serif text-4xl md:text-6xl text-white leading-[1.1]"
              >
                Homeowners. Investors. Both.
              </motion.h2>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ──────────────────────────────────────── */}
      <section
        className="py-40 md:py-56 bg-[#0d0d0d] border-t border-white/[0.06] text-center relative overflow-hidden"
        data-testid="sell-cta-section"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[20vw] font-serif text-white/[0.02] leading-none">Sell</span>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <motion.p
              variants={helalehReveal}
              className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-8 font-medium"
            >
              Let's Talk
            </motion.p>
            <motion.h2
              variants={helalehHeaderReveal}
              className="font-serif text-5xl md:text-7xl text-white mb-8 leading-[1.05] max-w-3xl mx-auto"
            >
              Ready to sell smarter?
            </motion.h2>
            <motion.p
              variants={helalehReveal}
              className="text-white/40 text-lg mb-14 max-w-xl mx-auto"
            >
              Let's talk about your property — no pressure, no obligation.
            </motion.p>
            <motion.div variants={helalehReveal}>
              <Link href="/contact">
                <button
                  className="inline-flex items-center gap-3 px-10 py-5 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] tracking-[0.25em] uppercase font-bold transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#0a0a0a] hover:border-[#D4AF37]"
                  data-testid="button-cta-consultation"
                >
                  Book Your Free Consultation
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
