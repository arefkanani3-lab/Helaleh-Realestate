import { motion } from "framer-motion";
import { useRoute } from "wouter";
import { useArticles } from "@/context/ArticlesContext";

export default function ArticleView() {
  const [match, params] = useRoute("/journal/:slug");
  const { articles } = useArticles();

  if (!match) return null;

  const article = articles.find((a) => a.slug === params!.slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white pt-40 pb-24">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-serif text-white mb-6">Article Not Found</h1>
            <p className="text-gray-400 text-lg">
              The article you're looking for doesn't exist or has been moved.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-40 pb-24">
      {/* Hero Image Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-[500px] overflow-hidden mb-16"
      >
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Meta Information */}
          <div className="mb-8 flex items-center gap-4 text-sm">
            <span className="text-[#d4af37] font-medium tracking-[0.15em] uppercase">
              {article.category}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-white/60 tracking-[0.1em] uppercase">
              {article.date}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-serif text-white mb-8 leading-tight">
            {article.title}
          </h1>

          {/* Content */}
          <div
            dangerouslySetInnerHTML={{ __html: article.content }}
            className="prose prose-invert max-w-none text-gray-300 text-lg leading-relaxed font-light space-y-6"
            style={{
              "--tw-prose-headings": "#d4af37",
              "--tw-prose-bold": "#ffffff",
              "--tw-prose-pre-bg": "#111",
            } as React.CSSProperties}
            data-testid="article-content"
          />
        </motion.div>

        {/* Author Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-white font-medium">Helaleh Real Estate Intelligence</span> – Curated market analysis and strategic insights for ultra-high-net-worth investors navigating Dubai's luxury real estate landscape.
          </p>
        </motion.div>
      </article>
    </div>
  );
}
