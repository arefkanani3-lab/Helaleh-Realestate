import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChevronLeft, TrendingUp, Loader2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import type { Community, Property } from "@shared/schema";

function formatPrice(price: number, currency: string = "AED"): string {
  if (price >= 1000000) return `${currency} ${(price / 1000000).toFixed(1)}M`;
  return `${currency} ${price.toLocaleString()}`;
}

function formatPriceShort(price: number): string {
  if (price >= 1000000) return `${(price / 1000000).toFixed(0)}M`;
  return price.toLocaleString();
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111] border border-[#333] rounded-lg px-4 py-3">
        <p className="text-white text-xs font-medium mb-1">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-xs" style={{ color: entry.color }}>
            {entry.name === "avgPrice" ? `Avg Price: AED ${formatPriceShort(entry.value)}` : `ROI: ${entry.value}%`}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function CommunityGuide() {
  const [, params] = useRoute("/communities/:slug");

  const { data: community, isLoading } = useQuery<Community>({
    queryKey: ["/api/communities", params?.slug],
    enabled: !!params?.slug,
  });

  const { data: allProperties } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] pt-20" data-testid="loading-community">
        <Loader2 size={40} className="text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  if (!community) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] pt-20">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4">Community Not Found</h1>
          <Link href="/">
            <span className="text-[#D4AF37] text-sm tracking-wide cursor-pointer" data-testid="link-back-home">
              Return Home
            </span>
          </Link>
        </div>
      </div>
    );
  }

  const communityProperties = allProperties?.filter(
    (p) => p.communitySlug === community.slug
  ) ?? [];

  return (
    <div className="bg-[#FAFAFA]">
      <section className="relative h-[60vh] md:h-[70vh] flex items-end" data-testid="community-hero">
        <img
          src={community.heroImage}
          alt={community.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-24 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">
              <span className="inline-flex items-center gap-2 text-white/50 text-xs tracking-[0.1em] uppercase mb-6 cursor-pointer transition-colors hover:text-white" data-testid="link-back">
                <ChevronLeft size={14} /> Back to Home
              </span>
            </Link>
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3 font-medium">
              Community Guide
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-4" data-testid="text-community-name">
              {community.name}
            </h1>
            <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed" data-testid="text-community-description">
              {community.description.substring(0, 150)}...
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white border-b border-[#E5E5E5]/50" data-testid="community-stats">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-wrap items-center justify-between gap-8 py-8">
            <div data-testid="text-avg-price">
              <p className="text-[#8E8E93] text-[10px] tracking-[0.15em] uppercase">Avg. Property Price</p>
              <p className="font-serif text-2xl text-[#1A1A1A]">{formatPrice(community.avgPrice)}</p>
            </div>
            <div data-testid="text-total-properties">
              <p className="text-[#8E8E93] text-[10px] tracking-[0.15em] uppercase">Available Properties</p>
              <p className="font-serif text-2xl text-[#1A1A1A]">{community.totalProperties}</p>
            </div>
            <div data-testid="text-roi">
              <p className="text-[#8E8E93] text-[10px] tracking-[0.15em] uppercase">Avg. ROI</p>
              <p className="font-serif text-2xl text-[#D4AF37]">{community.roi}%</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {community.highlights.slice(0, 3).map((h) => (
                <span
                  key={h}
                  className="px-3 py-1.5 text-xs tracking-wide text-[#8E8E93] border border-[#E5E5E5] rounded-md"
                  data-testid={`text-highlight-${h.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="text-[#8E8E93] text-base leading-[1.8] max-w-3xl">
            {community.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
          data-testid="market-trends-section"
        >
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3 font-medium">Market Intelligence</p>
              <h2 className="font-serif text-3xl text-[#1A1A1A]">Price & ROI Trends</h2>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp size={14} className="text-[#D4AF37]" />
              <span className="text-[#8E8E93] text-sm">5-Year Performance</span>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-xl p-6 md:p-10">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={community.marketTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis
                  dataKey="year"
                  stroke="#8E8E93"
                  tick={{ fontSize: 12 }}
                  axisLine={{ stroke: "#333" }}
                />
                <YAxis
                  yAxisId="price"
                  stroke="#8E8E93"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
                  axisLine={{ stroke: "#333" }}
                />
                <YAxis
                  yAxisId="roi"
                  orientation="right"
                  stroke="#8E8E93"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(v) => `${v}%`}
                  axisLine={{ stroke: "#333" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <defs>
                  <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F3E5AB" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#AA771C" />
                  </linearGradient>
                </defs>
                <Line
                  yAxisId="price"
                  type="monotone"
                  dataKey="avgPrice"
                  stroke="url(#goldGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#D4AF37", r: 5, stroke: "#1A1A1A", strokeWidth: 2 }}
                  name="avgPrice"
                />
                <Line
                  yAxisId="roi"
                  type="monotone"
                  dataKey="roi"
                  stroke="#8E8E93"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "#8E8E93", r: 4, stroke: "#1A1A1A", strokeWidth: 2 }}
                  name="roi"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-8 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C]" />
                <span className="text-[#8E8E93] text-xs">Avg. Price (AED)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-[#8E8E93] border-dashed" style={{ borderTop: "2px dashed #8E8E93", height: 0 }} />
                <span className="text-[#8E8E93] text-xs">ROI (%)</span>
              </div>
            </div>
          </div>
        </motion.div>

        {communityProperties.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-testid="community-properties-section"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-3 font-medium">Available</p>
            <h2 className="font-serif text-3xl text-[#1A1A1A] mb-8">Properties in {community.name}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {communityProperties.map((property) => (
                <Link key={property.id} href={`/properties/${property.slug}`}>
                  <div
                    className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-[#E5E5E5]/50"
                    data-testid={`card-community-property-${property.id}`}
                  >
                    <div className="relative aspect-[16/9]">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-md text-white text-xs border border-white/20">
                          {property.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-serif text-lg text-[#1A1A1A]">{property.title}</h3>
                        <span className="text-[#8E8E93] text-xs uppercase">{property.type}</span>
                      </div>
                      <p className="font-serif text-xl text-[#D4AF37] mb-3">{formatPrice(property.price)}</p>
                      <div className="flex items-center gap-4 text-[#8E8E93] text-sm">
                        <span>{property.bedrooms} Beds</span>
                        <span>{property.bathrooms} Baths</span>
                        <span>{property.sqft.toLocaleString()} sqft</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
