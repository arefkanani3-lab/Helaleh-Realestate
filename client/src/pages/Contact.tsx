import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  contactMethod: string;
  goal: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  contactMethod: "Email",
  goal: "Buy Luxury Home",
};

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setErrorMsg("Please enter your full name.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          contactMethod: form.contactMethod,
          goal: form.goal,
        }),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("success");
        setForm(EMPTY_FORM);
      } else {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  const isLoading = status === "loading";

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center lg:text-left"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Connect With Us</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight">
            Request a Private Consultation
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Side: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-12">
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6" data-testid="contact-portrait">
                <div className="relative w-48 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-[#D4AF37]/25 shrink-0">
                  <img src="/helaleh-contact.jpg" alt="Helaleh" className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-3">Speak Directly With</p>
                  <p className="font-serif text-3xl text-white mb-2">Helaleh</p>
                  <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                    Every enquiry is answered personally — in Spain or in Dubai.
                  </p>
                </div>
              </div>

              <div>
                <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mb-4">VIP Concierge Email</p>
                <a
                  href="mailto:info@helaleh.com"
                  className="text-xl md:text-2xl text-white hover:text-[#D4AF37] transition-colors font-serif"
                  data-testid="link-email"
                >
                  info@helaleh.com
                </a>
              </div>

              <div>
                <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mb-6">Direct Line</p>
                <a
                  href="https://wa.me/971502038457"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 px-8 py-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl text-white hover:bg-[#25D366]/20 transition-all group shadow-[0_0_20px_rgba(37,211,102,0.1)]"
                  data-testid="link-whatsapp"
                >
                  <MessageCircle className="text-[#25D366]" size={24} />
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-bold">Chat on WhatsApp</span>
                    <span className="text-lg">+971 50 203 8457</span>
                  </div>
                </a>
              </div>

              <div className="pt-12 border-t border-white/5">
                <p className="text-white/20 text-sm leading-relaxed max-w-sm italic">
                  "Excellence is not an act, but a habit. We look forward to finding your next address in Spain or Dubai."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: VIP Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 md:p-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 blur-3xl rounded-full pointer-events-none" />

            <AnimatePresence mode="wait">
              {status === "success" ? (
                /* ── Success state ─────────────────────────────────────── */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col items-center justify-center text-center py-12 gap-6"
                  data-testid="form-success"
                >
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
                    <CheckCircle size={28} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-3">Received</p>
                    <h3 className="font-serif text-2xl text-white mb-3">Thank you.</h3>
                    <p className="text-white/45 text-sm leading-relaxed max-w-xs">
                      Our advisory team will contact you shortly to arrange your private consultation.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-[10px] tracking-[0.2em] uppercase text-white/25 hover:text-[#D4AF37]/70 transition-colors underline underline-offset-2 cursor-pointer"
                    data-testid="button-submit-another"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                /* ── Form state ────────────────────────────────────────── */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-7 relative z-10"
                  onSubmit={handleSubmit}
                  data-testid="contact-form"
                >
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                      Full Name <span className="text-white/30">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Your Name"
                      required
                      disabled={isLoading}
                      data-testid="input-name"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[#D4AF37] placeholder:text-white/20 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="your@email.com"
                      disabled={isLoading}
                      data-testid="input-email"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[#D4AF37] placeholder:text-white/20 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="+971 50 000 0000"
                      disabled={isLoading}
                      data-testid="input-phone"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[#D4AF37] placeholder:text-white/20 transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* Preferred Contact Method */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Preferred Contact Method</label>
                    <select
                      value={form.contactMethod}
                      onChange={set("contactMethod")}
                      disabled={isLoading}
                      data-testid="select-contact-method"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[#D4AF37] transition-colors appearance-none cursor-pointer disabled:opacity-50"
                    >
                      <option className="bg-[#0a0a0a]">Email</option>
                      <option className="bg-[#0a0a0a]">WhatsApp</option>
                      <option className="bg-[#0a0a0a]">Phone Call</option>
                    </select>
                  </div>

                  {/* Goal */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">What are you looking to achieve?</label>
                    <select
                      value={form.goal}
                      onChange={set("goal")}
                      disabled={isLoading}
                      data-testid="select-goal"
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[#D4AF37] transition-colors appearance-none cursor-pointer disabled:opacity-50"
                    >
                      <option className="bg-[#0a0a0a]">Buy Luxury Home</option>
                      <option className="bg-[#0a0a0a]">High-ROI Investment</option>
                      <option className="bg-[#0a0a0a]">Sell Property</option>
                      <option className="bg-[#0a0a0a]">Golden Visa</option>
                      <option className="bg-[#0a0a0a]">Portfolio Advisory</option>
                      <option className="bg-[#0a0a0a]">Off-Plan Acquisition</option>
                    </select>
                  </div>

                  {/* Error message */}
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-start gap-3 px-4 py-3 rounded-lg bg-red-500/8 border border-red-500/20"
                        data-testid="form-error"
                      >
                        <AlertCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-red-400 text-xs leading-relaxed">{errorMsg}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    data-testid="button-request-advisory"
                    className="w-full py-5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-[10px] tracking-[0.2em] uppercase font-bold shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        REQUEST ADVISORY
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
