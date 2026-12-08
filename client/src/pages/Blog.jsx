import { motion } from "framer-motion";
import { Link } from "wouter";
import { useArticles } from "@/context/ArticlesContext";

export default function Blog() {
  const { articles } = useArticles();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">News & Insights.</h1>
          <p className="text-gray-400 max-w-2xl text-lg">
            Stay ahead of the curve with our curated analysis of Dubai's luxury real estate landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Link key={article.id} href={`/journal/${article.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative overflow-hidden h-[450px] group cursor-pointer border border-white/5 hover:border-[#d4af37]/30 transition-colors duration-500"
                data-testid={`blog-card-${article.id}`}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-[2s] ease-in-out"
                  style={{ backgroundImage: `url(${article.image})` }}
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent opacity-90" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full justify-end p-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4af37] font-bold">
                        {article.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
                        {article.date}
                      </span>
                    </div>

                    <h3 className="text-2xl font-serif text-white leading-tight group-hover:text-[#d4af37] transition-colors duration-300">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
