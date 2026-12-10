import { useEffect, useMemo, useState } from "react";
import { formatMoney, formatArea, propertyMarket } from "@/lib/currency";
import ApproxPrices from "@/components/ApproxPrices";
import { useFxRates, priceLines } from "@/lib/currency";

function EuroPrice({ price, currency }: { price: number; currency?: string | null }) {
  const { data: fx } = useFxRates();
  return <>{priceLines(price, currency || "AED", "EUR", fx, false).main}</>;
}
import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bed,
  Bath,
  Maximize,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Play,
  Check,
  X,
  CheckCircle2,
  Waves,
  Dumbbell,
  Bell,
  Smartphone,
  Car,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const COUNTRY_CODES: Array<[string, string]> = [
  ["+1", "United States / Canada (+1)"],
  ["+7", "Russia / Kazakhstan (+7)"],
  ["+20", "Egypt (+20)"],
  ["+27", "South Africa (+27)"],
  ["+30", "Greece (+30)"],
  ["+31", "Netherlands (+31)"],
  ["+32", "Belgium (+32)"],
  ["+33", "France (+33)"],
  ["+34", "Spain (+34)"],
  ["+36", "Hungary (+36)"],
  ["+39", "Italy / Vatican City (+39)"],
  ["+40", "Romania (+40)"],
  ["+41", "Switzerland (+41)"],
  ["+43", "Austria (+43)"],
  ["+44", "United Kingdom (+44)"],
  ["+45", "Denmark (+45)"],
  ["+46", "Sweden (+46)"],
  ["+47", "Norway (+47)"],
  ["+48", "Poland (+48)"],
  ["+49", "Germany (+49)"],
  ["+52", "Mexico (+52)"],
  ["+53", "Cuba (+53)"],
  ["+54", "Argentina (+54)"],
  ["+55", "Brazil (+55)"],
  ["+56", "Chile (+56)"],
  ["+57", "Colombia (+57)"],
  ["+58", "Venezuela (+58)"],
  ["+60", "Malaysia (+60)"],
  ["+61", "Australia (+61)"],
  ["+62", "Indonesia (+62)"],
  ["+63", "Philippines (+63)"],
  ["+64", "New Zealand (+64)"],
  ["+65", "Singapore (+65)"],
  ["+66", "Thailand (+66)"],
  ["+81", "Japan (+81)"],
  ["+82", "South Korea (+82)"],
  ["+84", "Vietnam (+84)"],
  ["+86", "China (+86)"],
  ["+90", "Turkey (+90)"],
  ["+91", "India (+91)"],
  ["+92", "Pakistan (+92)"],
  ["+93", "Afghanistan (+93)"],
  ["+94", "Sri Lanka (+94)"],
  ["+95", "Myanmar (+95)"],
  ["+98", "Iran (+98)"],
  ["+211", "South Sudan (+211)"],
  ["+212", "Morocco / Western Sahara (+212)"],
  ["+213", "Algeria (+213)"],
  ["+216", "Tunisia (+216)"],
  ["+218", "Libya (+218)"],
  ["+220", "Gambia (+220)"],
  ["+221", "Senegal (+221)"],
  ["+222", "Mauritania (+222)"],
  ["+223", "Mali (+223)"],
  ["+224", "Guinea (+224)"],
  ["+225", "Ivory Coast (+225)"],
  ["+226", "Burkina Faso (+226)"],
  ["+227", "Niger (+227)"],
  ["+228", "Togo (+228)"],
  ["+229", "Benin (+229)"],
  ["+230", "Mauritius (+230)"],
  ["+231", "Liberia (+231)"],
  ["+232", "Sierra Leone (+232)"],
  ["+233", "Ghana (+233)"],
  ["+234", "Nigeria (+234)"],
  ["+235", "Chad (+235)"],
  ["+236", "Central African Republic (+236)"],
  ["+237", "Cameroon (+237)"],
  ["+238", "Cape Verde (+238)"],
  ["+239", "São Tomé and Príncipe (+239)"],
  ["+240", "Equatorial Guinea (+240)"],
  ["+241", "Gabon (+241)"],
  ["+242", "Republic of the Congo (+242)"],
  ["+243", "Democratic Republic of the Congo (+243)"],
  ["+244", "Angola (+244)"],
  ["+245", "Guinea-Bissau (+245)"],
  ["+246", "Diego Garcia (+246)"],
  ["+248", "Seychelles (+248)"],
  ["+249", "Sudan (+249)"],
  ["+250", "Rwanda (+250)"],
  ["+251", "Ethiopia (+251)"],
  ["+252", "Somalia (+252)"],
  ["+253", "Djibouti (+253)"],
  ["+254", "Kenya (+254)"],
  ["+255", "Tanzania (+255)"],
  ["+256", "Uganda (+256)"],
  ["+257", "Burundi (+257)"],
  ["+258", "Mozambique (+258)"],
  ["+260", "Zambia (+260)"],
  ["+261", "Madagascar (+261)"],
  ["+262", "Réunion / Mayotte (+262)"],
  ["+263", "Zimbabwe (+263)"],
  ["+264", "Namibia (+264)"],
  ["+265", "Malawi (+265)"],
  ["+266", "Lesotho (+266)"],
  ["+267", "Botswana (+267)"],
  ["+268", "Eswatini (+268)"],
  ["+269", "Comoros (+269)"],
  ["+290", "Saint Helena (+290)"],
  ["+291", "Eritrea (+291)"],
  ["+297", "Aruba (+297)"],
  ["+298", "Faroe Islands (+298)"],
  ["+299", "Greenland (+299)"],
  ["+350", "Gibraltar (+350)"],
  ["+351", "Portugal (+351)"],
  ["+352", "Luxembourg (+352)"],
  ["+353", "Ireland (+353)"],
  ["+354", "Iceland (+354)"],
  ["+355", "Albania (+355)"],
  ["+356", "Malta (+356)"],
  ["+357", "Cyprus (+357)"],
  ["+358", "Finland (+358)"],
  ["+359", "Bulgaria (+359)"],
  ["+370", "Lithuania (+370)"],
  ["+371", "Latvia (+371)"],
  ["+372", "Estonia (+372)"],
  ["+373", "Moldova (+373)"],
  ["+374", "Armenia (+374)"],
  ["+375", "Belarus (+375)"],
  ["+376", "Andorra (+376)"],
  ["+377", "Monaco (+377)"],
  ["+378", "San Marino (+378)"],
  ["+380", "Ukraine (+380)"],
  ["+381", "Serbia (+381)"],
  ["+382", "Montenegro (+382)"],
  ["+383", "Kosovo (+383)"],
  ["+385", "Croatia (+385)"],
  ["+386", "Slovenia (+386)"],
  ["+387", "Bosnia and Herzegovina (+387)"],
  ["+389", "North Macedonia (+389)"],
  ["+420", "Czech Republic (+420)"],
  ["+421", "Slovakia (+421)"],
  ["+423", "Liechtenstein (+423)"],
  ["+500", "Falkland Islands (+500)"],
  ["+501", "Belize (+501)"],
  ["+502", "Guatemala (+502)"],
  ["+503", "El Salvador (+503)"],
  ["+504", "Honduras (+504)"],
  ["+505", "Nicaragua (+505)"],
  ["+506", "Costa Rica (+506)"],
  ["+507", "Panama (+507)"],
  ["+508", "Saint Pierre and Miquelon (+508)"],
  ["+509", "Haiti (+509)"],
  ["+590", "Guadeloupe / Saint Martin (+590)"],
  ["+591", "Bolivia (+591)"],
  ["+592", "Guyana (+592)"],
  ["+593", "Ecuador (+593)"],
  ["+594", "French Guiana (+594)"],
  ["+595", "Paraguay (+595)"],
  ["+596", "Martinique (+596)"],
  ["+597", "Suriname (+597)"],
  ["+598", "Uruguay (+598)"],
  ["+599", "Curaçao / Caribbean Netherlands (+599)"],
  ["+670", "Timor-Leste (+670)"],
  ["+672", "Antarctica / Australia Territories (+672)"],
  ["+673", "Brunei (+673)"],
  ["+674", "Nauru (+674)"],
  ["+675", "Papua New Guinea (+675)"],
  ["+676", "Tonga (+676)"],
  ["+677", "Solomon Islands (+677)"],
  ["+678", "Vanuatu (+678)"],
  ["+679", "Fiji (+679)"],
  ["+680", "Palau (+680)"],
  ["+681", "Wallis and Futuna (+681)"],
  ["+682", "Cook Islands (+682)"],
  ["+683", "Niue (+683)"],
  ["+685", "Samoa (+685)"],
  ["+686", "Kiribati (+686)"],
  ["+687", "New Caledonia (+687)"],
  ["+688", "Tuvalu (+688)"],
  ["+689", "French Polynesia (+689)"],
  ["+690", "Tokelau (+690)"],
  ["+691", "Micronesia (+691)"],
  ["+692", "Marshall Islands (+692)"],
  ["+850", "North Korea (+850)"],
  ["+852", "Hong Kong (+852)"],
  ["+853", "Macau (+853)"],
  ["+855", "Cambodia (+855)"],
  ["+856", "Laos (+856)"],
  ["+880", "Bangladesh (+880)"],
  ["+886", "Taiwan (+886)"],
  ["+960", "Maldives (+960)"],
  ["+961", "Lebanon (+961)"],
  ["+962", "Jordan (+962)"],
  ["+963", "Syria (+963)"],
  ["+964", "Iraq (+964)"],
  ["+965", "Kuwait (+965)"],
  ["+966", "Saudi Arabia (+966)"],
  ["+967", "Yemen (+967)"],
  ["+968", "Oman (+968)"],
  ["+970", "Palestine (+970)"],
  ["+971", "United Arab Emirates (+971)"],
  ["+972", "Israel (+972)"],
  ["+973", "Bahrain (+973)"],
  ["+974", "Qatar (+974)"],
  ["+975", "Bhutan (+975)"],
  ["+976", "Mongolia (+976)"],
  ["+977", "Nepal (+977)"],
  ["+992", "Tajikistan (+992)"],
  ["+993", "Turkmenistan (+993)"],
  ["+994", "Azerbaijan (+994)"],
  ["+995", "Georgia (+995)"],
  ["+996", "Kyrgyzstan (+996)"],
  ["+998", "Uzbekistan (+998)"],
];

function ConsultationSidebarForm() {
  const { toast } = useToast();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      toast({ title: "Missing information", description: "Please complete name, email and phone.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      console.log("Viewing request:", { fullName, email, phone: `${countryCode} ${phone}` });
      setFullName("");
      setEmail("");
      setPhone("");
      setCountryCode("+971");
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 text-center" data-testid="consultation-success">
        <CheckCircle2 className="mx-auto text-[#D4AF37]" size={40} />
        <h4 className="mt-5 font-serif text-xl text-white">Request Received</h4>
        <p className="mt-3 text-sm leading-6 text-white/60">A senior advisor will contact you shortly to arrange your private viewing.</p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="mt-6 text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] hover:text-white"
          data-testid="button-continue-browsing"
        >
          Continue Browsing
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} data-testid="form-consultation-sidebar">
      <input
        type="text"
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Full Name"
        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#D4AF37]"
        data-testid="input-name"
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email Address"
        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#D4AF37]"
        data-testid="input-email"
      />
      <div className="grid grid-cols-[120px_1fr] overflow-hidden rounded-xl border border-white/10 bg-black/30 focus-within:border-[#D4AF37]">
        <select
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          className="bg-black/40 px-3 py-3 text-sm text-white outline-none"
          data-testid="select-country-code"
        >
          {COUNTRY_CODES.map(([value, label]) => (
            <option key={value} value={value} className="bg-[#111]">{label}</option>
          ))}
        </select>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none"
          data-testid="input-phone"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] px-4 py-3 text-sm font-medium uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-90 disabled:opacity-60"
        data-testid="button-book-viewing"
      >
        {isSubmitting ? "Sending..." : "Request Consultation"}
      </button>
    </form>
  );
}
import type { Property } from "@shared/schema";

function formatPrice(price: number, currency: string = "AED"): string {
  return formatMoney(price, currency);
}

function toEmbedUrl(url?: string) {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : trimmed;
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : trimmed;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const id = parts[parts.length - 1];
      return id ? `https://player.vimeo.com/video/${id}` : trimmed;
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

function resolveImage(src?: string) {
  if (!src) return "/helaleh-logo-transparent.png";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) return src;
  return `/${src.replace(/^\.?\/?/, "")}`;
}

function resolveGalleryImage(src?: string) {
  if (!src) return "/helaleh-logo-transparent.png";
  const normalized = src.trim();
  if (!normalized) return "/helaleh-logo-transparent.png";
  return normalized;
}

function getAmenityIcon(amenity: string) {
  const value = amenity.toLowerCase();
  if (value.includes("pool") || value.includes("swim")) return <Waves size={15} className="text-[#D4AF37]" />;
  if (value.includes("gym") || value.includes("fitness") || value.includes("workout")) return <Dumbbell size={15} className="text-[#D4AF37]" />;
  if (value.includes("concierge") || value.includes("service")) return <Bell size={15} className="text-[#D4AF37]" />;
  if (value.includes("smart") || value.includes("tech")) return <Smartphone size={15} className="text-[#D4AF37]" />;
  if (value.includes("valet") || value.includes("parking") || value.includes("garage")) return <Car size={15} className="text-[#D4AF37]" />;
  if (value.includes("security") || value.includes("safe")) return <Shield size={15} className="text-[#D4AF37]" />;
  if (value.includes("spa") || value.includes("wellness")) return <Sparkles size={15} className="text-[#D4AF37]" />;
  return <Star size={15} className="text-[#D4AF37]" />;
}

export default function PropertyDetail() {
  const [, params] = useRoute("/properties/:slug");
  const { data: property, isLoading } = useQuery<Property>({
    queryKey: ["/api/properties", params?.slug],
    enabled: !!params?.slug,
  });

  console.log("API Response:", property);

  const galleryImages = useMemo(() => {
    if (!property) return [];
    return property.images.map(resolveImage);
  }, [property]);

  const coverImage = galleryImages[0] || "/helaleh-logo-transparent.png";
  const videoUrl = toEmbedUrl((property as any)?.videoUrl || (property as any)?.videoTourUrl || "");

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () => setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));
  const showNext = () => setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, galleryImages.length]);

  const na = (value: unknown): string => {
    if (value === null || value === undefined) return "N/A";
    if (typeof value === "string" && value.trim() === "") return "N/A";
    if (typeof value === "number" && (Number.isNaN(value) || value <= 0)) return "N/A";
    return String(value);
  };

  const p = (property || {}) as any;
  const specs: { label: string; value: string }[] = property
    ? [
        { label: "Handover", value: na(property.handoverDate) },
        { label: "Price", value: property.price ? formatPrice(property.price, property.currency) : "N/A" },
      ]
    : [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] pt-20" data-testid="loading-property">
        <Loader2 size={40} className="text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] pt-20">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-white mb-4">Property Not Found</h1>
          <Link href="/">
            <span className="text-[#D4AF37] text-sm tracking-wide cursor-pointer" data-testid="link-back-home">
              Return Home
            </span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] text-white">
      <section className="relative min-h-[86vh] overflow-hidden" data-testid="property-hero">
        <img src={coverImage} alt={property.title} className="absolute inset-0 h-full w-full object-cover" data-testid="img-cover-photo" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/25" />
        <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-[1440px] flex-col justify-end px-6 pb-10 pt-24 md:px-12 lg:px-24 lg:pb-14">
          <Link href="/">
            <span className="inline-flex items-center gap-2 text-white/60 text-xs tracking-[0.15em] uppercase mb-6 cursor-pointer hover:text-white" data-testid="link-back">
              <ChevronLeft size={14} /> Back to Home
            </span>
          </Link>

          <div className="max-w-4xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#D4AF37]/75" data-testid="text-property-type">
                {property.type}
              </span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-white/30" data-testid="text-sidebar-version">v2.3</span>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.02] text-white" data-testid="text-property-title">
              {property.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-white/75">
              <div className="flex items-center gap-2" data-testid="text-property-location">
                <MapPin size={14} className="text-[#D4AF37]" />
                <span className="text-sm md:text-base">{property.address}</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-white/30" />
              <div className="text-sm md:text-base font-medium" data-testid="text-property-price">
                <EuroPrice price={property.price} currency={property.currency} />
              </div>
              <ApproxPrices price={property.price} currency={property.currency} />
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-0 z-40 border-y border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24 py-4 overflow-x-auto">
          <div className="flex min-w-max items-center gap-6 text-white/80">
            <div className="flex items-center gap-2" data-testid="text-spec-beds"><Bed size={16} className="text-[#D4AF37]" /> {property.bedrooms} Beds</div>
            <div className="flex items-center gap-2" data-testid="text-spec-baths"><Bath size={16} className="text-[#D4AF37]" /> {property.bathrooms} Baths</div>
            <div className="flex items-center gap-2" data-testid="text-spec-sqft"><Maximize size={16} className="text-[#D4AF37]" /> {formatArea(property.sqft, propertyMarket(property))}</div>
            <div className="flex items-center gap-2" data-testid="text-spec-handover"><Calendar size={16} className="text-[#D4AF37]" /> {property.handoverDate}</div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="space-y-14">
            <section className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20">
              <h2 className="mb-5 font-serif text-3xl text-white">Description</h2>
              <div className="max-w-4xl text-[1.125rem] text-[#E0E0E0]" data-testid="text-property-description">
                {(property?.details || "Description not loading")
                  .split(/\n\n+/)
                  .map((para: string, i: number) => (
                    <p key={i} className="mb-7 leading-[1.8]">{para.trim()}</p>
                  ))}
              </div>
              <span className="absolute bottom-4 right-5 text-[9px] uppercase tracking-[0.35em] text-white/25" data-testid="text-description-version">v2.4</span>
            </section>

            <section data-testid="property-specifications-section">
              <h2 className="mb-2 font-serif text-3xl text-white">Project &amp; Unit Specifications</h2>
              <p className="mb-8 text-xs uppercase tracking-[0.25em] text-[#D4AF37]/70">Curated detail. Verified intelligence.</p>
              <div className="rounded-3xl border border-[#D4AF37]/15 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8 shadow-2xl shadow-black/30 backdrop-blur-sm md:p-10">
                <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto">
                  {specs.map((spec) => {
                    return (
                      <div key={spec.label} className="rounded-2xl border border-[#D4AF37]/15 bg-black/25 px-5 py-6 text-center" data-testid={`spec-${spec.label.toLowerCase().replace(/\s+/g, "-").replace(/[()]/g, "")}`}>
                        <p className="text-sm uppercase tracking-[0.05em] text-[#E5C07B]">{spec.label}{spec.label === "Price" ? <span className="ml-2 text-[9px] tracking-[0.3em] text-[#E5C07B]/65">v2.10</span> : null}</p>
                        <p className="mt-3 font-serif text-2xl leading-tight text-white">
                          {spec.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {videoUrl && (
              <section data-testid="video-tour-section">
                <h2 className="mb-5 font-serif text-3xl text-white">AI Agent Tour</h2>
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
                  <div className="aspect-video">
                    <iframe
                      src={videoUrl}
                      title={`${property.title} video tour`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      data-testid="iframe-video-tour"
                    />
                  </div>
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-5 font-serif text-3xl text-white">Amenities & Features</h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {(property?.amenities || []).map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 rounded-full border border-white/10 bg-black/35 px-5 py-4 shadow-[0_0_0_1px_rgba(212,175,55,0.04)]">
                    {getAmenityIcon(amenity)}
                    <span className="text-sm tracking-wide text-white/85" data-testid={`text-amenity-${amenity.toLowerCase().replace(/\s+/g, '-')}`}>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {galleryImages.length > 1 && (
              <section data-testid="property-gallery-section">
                <h2 className="mb-5 font-serif text-3xl text-white">Property Gallery</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {galleryImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-black/30 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                      data-testid={`button-gallery-${index}`}
                    >
                      <img
                        src={resolveGalleryImage(image)}
                        alt={`${property.title} gallery ${index + 1}`}
                        className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => (e.currentTarget.style.display = "none")}
                        data-testid={`img-gallery-${index}`}
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="rounded-full border border-[#D4AF37]/40 bg-black/40 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-[#F3E5AB]">View</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 h-fit">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">BOOK A PRIVATE CONSULTATION</p>
                <h3 className="mt-3 font-serif text-2xl text-white">Private Consultation</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">Schedule with our luxury advisory team.</p>
              </div>
              <ConsultationSidebarForm />
              <p className="mt-6 text-right text-[9px] uppercase tracking-[0.3em] text-white/25" data-testid="text-sidebar-version">v2.1</p>
            </div>

          </aside>
        </div>
      </main>

      <AnimatePresence>
        {lightboxIndex !== null && galleryImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md"
            onClick={closeLightbox}
            data-testid="lightbox-overlay"
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
              aria-label="Close gallery"
              data-testid="button-lightbox-close"
            >
              <X size={20} />
            </button>

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showPrev(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] md:left-8"
                  aria-label="Previous image"
                  data-testid="button-lightbox-prev"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showNext(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] md:right-8"
                  aria-label="Next image"
                  data-testid="button-lightbox-next"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={resolveGalleryImage(galleryImages[lightboxIndex])}
              alt={`${property.title} gallery ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] rounded-xl border border-white/10 object-contain shadow-2xl shadow-black/60"
              data-testid="img-lightbox"
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-white/70" data-testid="text-lightbox-counter">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
