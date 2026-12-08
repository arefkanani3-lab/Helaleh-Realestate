import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, Send } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Careers() {
  const [showModal, setShowModal] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const benefits = [
    "AI-Powered Lead Generation",
    "Exclusive Inventory (Off-Market Vault)",
    "Uncapped Earning Potential"
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen pt-32 pb-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Join the Elite</p>
            <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
              Don't Just Sell Real Estate. <br />
              <span className="italic text-white/90">Shape the Dubai Skyline.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-12">
              At Helaleh, we don't hire agents; we partner with industry leaders. If you have a proven track record in Dubai’s luxury market, your empire awaits.
            </p>

            <div className="space-y-6 mb-12">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-4 group">
                  <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 group-hover:bg-[#D4AF37] transition-all duration-300">
                    <CheckCircle2 size={14} className="text-[#D4AF37] group-hover:text-black" />
                  </div>
                  <span className="text-white/80 text-sm tracking-wide">{benefit}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setShowModal(true)}
              className="px-10 py-5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-[10px] tracking-[0.2em] uppercase font-bold shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              Apply in Strict Confidence
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative aspect-square rounded-2xl overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover grayscale brightness-50"
              alt="Luxury Architecture"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>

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
              className="relative w-full max-w-xl bg-[#0a0a0a] border border-[#D4AF37]/30 rounded-2xl p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] no-scrollbar"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors p-2"
              >
                <X size={20} />
              </button>

              <div className="mb-10">
                <h2 className="font-serif text-3xl text-white mb-2 bg-gradient-to-r from-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">
                  Confidential Partner Application
                </h2>
                <p className="text-gray-400 text-sm">Your information is strictly confidential. Join the Helaleh empire.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Full Name" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Mobile Number</label>
                  <input 
                    type="tel" 
                    placeholder="+971 ..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">LinkedIn Profile URL</label>
                  <input 
                    type="url" 
                    placeholder="https://linkedin.com/in/..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Years of Dubai Experience</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-all appearance-none cursor-pointer">
                    <option className="bg-[#0a0a0a]" value="">Select Experience...</option>
                    <option className="bg-[#0a0a0a]" value="<2">Less than 2 Years</option>
                    <option className="bg-[#0a0a0a]" value="2-5">2 - 5 Years</option>
                    <option className="bg-[#0a0a0a]" value="5+">5+ Years (Market Leader)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">What is your proudest real estate achievement?</label>
                  <textarea 
                    placeholder="e.g., Closed an AED 45M penthouse in Palm Jumeirah..." 
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-sm outline-none focus:border-[#D4AF37]/50 transition-all resize-none"
                    required
                  />
                </div>

                <div className="flex items-start gap-3 group cursor-pointer" onClick={() => setAgreed(!agreed)}>
                  <div className={`mt-0.5 w-5 h-5 rounded border transition-all flex items-center justify-center ${agreed ? "bg-[#D4AF37] border-[#D4AF37]" : "border-white/20 group-hover:border-[#D4AF37]/50"}`}>
                    {agreed && <CheckCircle2 size={12} className="text-black" />}
                  </div>
                  <p className="text-gray-400 text-[10px] leading-relaxed select-none">
                    I understand this application is strictly confidential and will only be reviewed by the Directorship team.
                  </p>
                </div>

                <button 
                  type="submit"
                  disabled={!agreed}
                  className={`w-full py-5 rounded-xl text-[10px] tracking-[0.2em] uppercase font-bold shadow-2xl transition-all duration-500 flex items-center justify-center gap-3 ${
                    agreed 
                      ? "bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] hover:scale-[1.02]" 
                      : "bg-white/10 text-white/30 cursor-not-allowed opacity-50"
                  }`}
                >
                  <Send size={14} />
                  SUBMIT IN CONFIDENCE
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

