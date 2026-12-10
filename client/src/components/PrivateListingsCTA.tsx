import { Link } from "wouter";
import { ArrowRight, KeyRound } from "lucide-react";

/** Shown wherever listings would appear but none are published yet. */
export default function PrivateListingsCTA({ market }: { market?: "Spain" | "Dubai" | "all" }) {
  const where =
    market === "Spain" ? "on the Costa del Sol, in Madrid and Barcelona" :
    market === "Dubai" ? "across Dubai's prime communities" :
    "in Spain and Dubai";
  return (
    <div
      className="max-w-3xl mx-auto text-center border border-[#D4AF37]/25 bg-[#111111] rounded-xl px-8 py-14 md:px-16"
      data-testid="private-listings-cta"
    >
      <div className="w-12 h-12 mx-auto mb-6 rounded-full border border-[#D4AF37]/40 flex items-center justify-center">
        <KeyRound size={18} className="text-[#D4AF37]" />
      </div>
      <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 font-medium">Private &amp; Off-Market</p>
      <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">Curated for you, not listed for everyone</h3>
      <p className="text-white/50 text-sm md:text-base leading-relaxed mb-8">
        Many of the finest homes {where} change hands discreetly. Share your brief and Helaleh
        will prepare a personal shortlist with clear numbers for each property.
      </p>
      <Link href="/consultation">
        <span className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] text-xs tracking-[0.2em] uppercase font-bold rounded-md cursor-pointer hover:opacity-90 transition-opacity">
          Request a Private Shortlist <ArrowRight size={14} />
        </span>
      </Link>
    </div>
  );
}
