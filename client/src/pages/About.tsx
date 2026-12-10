import { motion } from "framer-motion";
import { Shield, Lock, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function About() {
  const sections = [
    {
      title: "Unrivaled Market Intelligence",
      description: "Harnessing real-time data and AI to spot the next high-growth areas in Spain and Dubai.",
      icon: <Zap className="text-[#D4AF37]" size={24} />
    },
    {
      title: "The Off-Market Vault",
      description: "Exclusive access to pocket listings and ultra-luxury estates never seen on the public market.",
      icon: <Lock className="text-[#D4AF37]" size={24} />
    },
    {
      title: "Seamless Execution",
      description: "End-to-end white-glove service, from initial advisory to keys in hand and beyond.",
      icon: <Shield className="text-[#D4AF37]" size={24} />
    }
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen pt-32 pb-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div variants={fadeUp} className="max-w-4xl mb-24">
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Our Ethos</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
            The Helaleh Standard: <br />
            <span className="italic text-white/90">Where Technology Meets Ultra-Luxury</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed">
            Helaleh Real Estate advises international buyers and investors in two of the world's most desirable property markets: Spain and Dubai. Based in Spain and active in Dubai, Helaleh guides clients buying on the Costa del Sol, in Madrid and Barcelona, in Dubai's prime communities — and those moving between the two, combining market data with a personal, discreet service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#D4AF37]/30 transition-all duration-500 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                {section.icon}
              </div>
              <h3 className="font-serif text-xl text-white mb-4">{section.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{section.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
