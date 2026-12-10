import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What makes Helaleh different?",
    a: "Helaleh works in two markets, Spain and Dubai, and specialises in clients who move between them: Gulf residents buying in Spain and European buyers investing in Dubai. You get one advisor, private shortlists and clear numbers for every property."
  },
  {
    q: "Can I buy property in Spain if I live in the UAE?",
    a: "Yes. Non-residents can buy property in Spain. You will need an NIE (foreigner tax number) and usually a Spanish bank account, and we recommend an independent lawyer. Viewings can be done by live video and the purchase can be signed by power of attorney."
  },
  {
    q: "What taxes do I pay when buying in Spain?",
    a: "For resale homes you pay a regional transfer tax (ITP) — 7% in Andalusia, including the Costa del Sol, and 6% in Madrid. New builds pay 10% VAT plus stamp duty (AJD), about 1.2–1.5% depending on the region. Notary, land registry and legal fees come on top. Your lawyer confirms the exact figures for your purchase."
  },
  {
    q: "Does buying property in Spain give me residency?",
    a: "Not on its own. Spain ended its investor golden visa in April 2025. We plan your purchase and connect you with immigration lawyers who confirm the right visa for your situation."
  },
  {
    q: "I have heard about a new tax on non-EU buyers in Spain. Does it apply?",
    a: "A tax of up to 100% on non-resident, non-EU buyers has been proposed by the Spanish government, but it has not been passed into law. We follow it closely and will confirm the current rules before you commit to any purchase."
  },
  {
    q: "How does purchasing property help me get a UAE Golden Visa?",
    a: "Property in Dubai worth AED 2 million (about €470,000) or more — ready, off-plan or mortgaged — can qualify you for the renewable 10-year UAE Golden Visa. We align your purchase with the requirements and coordinate the application with trusted specialists."
  },
  {
    q: "Are there any property taxes in Dubai?",
    a: "There is no annual property tax and no personal income tax in Dubai. Buyers pay a one-off 4% Dubai Land Department transfer fee, usually in full, plus small registration and trustee fees."
  },
  {
    q: "Can I pay in euros, dirhams or cryptocurrency?",
    a: "Spanish purchases are completed in euros and Dubai purchases in dirhams. Some Dubai developers accept cryptocurrency through regulated payment providers; availability depends on the property, so we confirm the options case by case."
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
