import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function PrivateConsultation() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    countryCode: "+971",
    phone: "",
    investmentBracket: "",
    requirements: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const countryCodes = [
    ["+971", "UAE (+971)"],
    ["+1", "USA (+1)"],
    ["+44", "UK (+44)"],
    ["+966", "KSA (+966)"],
    ["+7", "Russia (+7)"],
    ["+86", "China (+86)"],
    ["+98", "Iran (+98)"]
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({ title: "Missing information", description: "Please complete your contact details.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Form submitted:", formData);
      setFormData({
        fullName: "",
        email: "",
        countryCode: "+971",
        phone: "",
        investmentBracket: "",
        requirements: ""
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      toast({ title: "Submission failed", description: "Please try again in a moment.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen pt-40 pb-32"
    >
      <div className="max-w-2xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">
            Schedule a Private Consultation
          </h1>
          <p className="text-white/60 text-lg md:text-xl">
            Connect with our senior advisory team to discuss your strategic real estate objectives and off-market opportunities.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form 
            key="consultation-form"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-8 max-w-xl mx-auto"
            data-testid="consultation-form"
          >
          {/* Full Name */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-white/60 mb-3 block font-medium">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              required
              className="w-full bg-[#111] border-b border-white/20 text-white p-4 focus:border-[#D4AF37] outline-none transition-colors placeholder:text-white/20 text-base"
              data-testid="input-fullname"
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-white/60 mb-3 block font-medium">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
              className="w-full bg-[#111] border-b border-white/20 text-white p-4 focus:border-[#D4AF37] outline-none transition-colors placeholder:text-white/20 text-base"
              data-testid="input-email"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-white/60 mb-3 block font-medium">
              Phone Number
            </label>
            <div className="grid grid-cols-[130px_1fr] overflow-hidden rounded-xl border border-white/20 bg-[#111] focus-within:border-[#D4AF37]">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="bg-[#111] px-4 py-4 text-sm text-white outline-none"
                data-testid="select-country-code"
              >
                {countryCodes.map(([value, label]) => (
                  <option key={value} value={value} className="bg-[#111]">{label}</option>
                ))}
              </select>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="55 123 4567"
                required
                className="w-full bg-transparent p-4 text-base text-white outline-none placeholder:text-white/20"
                data-testid="input-phone"
              />
            </div>
          </div>

          {/* Investment Bracket */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-white/60 mb-3 block font-medium">
              Investment Bracket
            </label>
            <select
              name="investmentBracket"
              value={formData.investmentBracket}
              onChange={handleChange}
              required
              className="w-full bg-[#111] border-b border-white/20 text-white p-4 focus:border-[#D4AF37] outline-none transition-colors text-base appearance-none cursor-pointer"
              data-testid="select-bracket"
            >
              <option value="">Select your investment bracket</option>
              <option value="1M-5M">AED 1M - AED 5M</option>
              <option value="5M-10M">AED 5M - AED 10M</option>
              <option value="10M-50M">AED 10M - AED 50M</option>
              <option value="50M+">AED 50M+</option>
            </select>
          </div>

          {/* Strategic Objectives */}
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-white/60 mb-3 block font-medium">
              Strategic Objectives / Additional Requirements
            </label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Tell us about your real estate goals and preferences..."
              rows={5}
              className="w-full bg-[#111] border-b border-white/20 text-white p-4 focus:border-[#D4AF37] outline-none transition-colors placeholder:text-white/20 text-base resize-none"
              data-testid="textarea-requirements"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={isSubmitting}
            className="w-full px-10 py-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#0a0a0a] font-medium tracking-[0.1em] uppercase text-sm rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed mt-8"
            data-testid="button-submit"
          >
            {isSubmitting ? "Submitting..." : "Request Consultation"}
          </motion.button>
          </motion.form>
        ) : (
          <motion.div key="consultation-success" variants={fadeUp} initial="hidden" animate="visible" className="max-w-xl mx-auto rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-12 text-center">
            <CheckCircle2 className="mx-auto text-[#D4AF37]" size={44} />
            <h3 className="mt-6 font-serif text-3xl text-white">Request Received</h3>
            <p className="mt-4 text-white/65 leading-7">Thank you. A dedicated luxury advisor will contact you shortly to arrange your private viewing.</p>
            <button type="button" onClick={() => setIsSubmitted(false)} className="mt-8 text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              Continue Browsing
            </button>
          </motion.div>
        )}
        </AnimatePresence>

        <motion.p 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-white/40 text-sm mt-8"
        >
          We respect your privacy. Your information is secure and will never be shared.
        </motion.p>
      </div>
    </motion.div>
  );
}
