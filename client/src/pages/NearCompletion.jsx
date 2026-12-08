import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function NearCompletion() {
  const [animateProgress, setAnimateProgress] = useState(false);

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["/api/near-completion-projects"],
  });

  useEffect(() => {
    if (!isLoading) setAnimateProgress(true);
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20">
      {/* Header Section */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 mb-16"
      >
        <h1 className="text-5xl font-serif text-white mb-4">
          Nearing Completion
        </h1>
        <p className="text-gray-400 text-lg">
          Secure your position in Dubai's most anticipated master developments, handing over within the next 12 months.
        </p>
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto px-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-sm animate-pulse h-[520px]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto px-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="relative group bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer overflow-hidden flex flex-col rounded-sm transition-all duration-500"
              data-testid={`project-card-${project.id}`}
            >
              {/* Image */}
              <div className="w-full h-80 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-[2s]"
                />
              </div>

              {/* Content */}
              <div className="p-8 relative z-10">
                {/* Top Row: Developer & Handover Date */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#d4af37] text-xs uppercase tracking-widest">
                    {project.developer}
                  </span>
                  <span className="text-white/60 text-xs bg-white/5 px-3 py-1 rounded-full">
                    {project.handover}
                  </span>
                </div>

                {/* Title & Location */}
                <h3 className="text-3xl font-serif text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-8">
                  {project.location}
                </p>

                {/* Progress Bar Container */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-white mb-2 uppercase tracking-wider">
                    <span>Construction Status</span>
                    <span>{project.progress}%</span>
                  </div>
                  
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={animateProgress ? { width: `${project.progress}%` } : { width: 0 }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                      className="h-full bg-[#d4af37]"
                    />
                  </div>
                </div>

                {/* Entry Price */}
                <div className="text-white font-light text-lg border-t border-white/10 pt-4 mt-2">
                  <span className="text-white/60 text-xs uppercase tracking-[0.1em] block mb-2">Entry Price</span>
                  <span className="text-[#d4af37]">{project.entryPrice}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
