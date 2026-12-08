import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What makes Helaleh different?",
    a: "Helaleh combines elite human advisory with cutting-edge AI technology, offering bespoke selections and off-market listings."
  },
  {
    q: "Can I purchase property in Dubai using Cryptocurrency?",
    a: "Yes. Helaleh facilitates seamless transactions using major cryptocurrencies (BTC, USDT) through regulated partners."
  },
  {
    q: "How does purchasing property help me get a UAE Golden Visa?",
    a: "Investing AED 2M+ qualifies you for a 10-Year Golden Visa. Our concierge handles the entire process."
  },
  {
    q: "Are there any property taxes in Dubai?",
    a: "No. Dubai offers a 0% tax environment on income, capital gains, and property."
  }
];

function AccordionItem({ question, answer, isOpen, onClick }: any) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl text-white/90 group-hover:text-[#D4AF37] transition-colors duration-300 font-serif">
          {question}
        </span>
        <ChevronDown 
          size={20} 
          className={`text-[#D4AF37] transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-white/40 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mb-16"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Inquiry Center</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight">
            Frequently Asked Questions
          </h1>
        </motion.div>

        <div className="max-w-4xl">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
