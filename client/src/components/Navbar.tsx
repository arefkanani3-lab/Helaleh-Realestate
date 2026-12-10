import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, ArrowRight, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  href?: string;
  isAdvancedSearch?: boolean;
  children?: { label: string; href: string; description?: string }[];
}

const navItems: NavItem[] = [
  {
    label: "Buy",
    children: [
      { label: "Property in Spain", href: "/buy?market=Spain", description: "Costa del Sol, Madrid & Barcelona" },
      { label: "Property in Dubai", href: "/buy?market=Dubai", description: "Palm, Downtown, Dubai Hills & more" },
      { label: "Apartments", href: "/collection?type=Apartment", description: "Luxury high-rise living" },
      { label: "Villas", href: "/collection?type=Villa", description: "Private estate residences" },
      { label: "Penthouses", href: "/collection?type=Penthouse", description: "Sky-high exclusivity" },
      { label: "Townhouses", href: "/collection?type=Townhouse", description: "Contemporary family homes" },
      { label: "Plots", href: "/collection?type=Plot", description: "Build your dream home" },
      { label: "Furnished & Ready to Move", href: "/collection?type=Furnished", description: "Move-in ready properties" },
    ],
  },
  {
    label: "Sell",
    href: "/sell",
  },
  {
    label: "Advance Search",
    href: "/advanced-search",
    isAdvancedSearch: true,
  },
  {
    label: "Luxe",
    children: [
      { label: "Exclusive Mansions & Penthouses", href: "/luxe", description: "The pinnacle of luxury" },
    ],
  },
  {
    label: "Insight",
    children: [
      { label: "Market Intelligence", href: "/market-intelligence", description: "Market analysis and insights" },
      { label: "Prestigious Enclaves", href: "/prestigious-enclaves", description: "Detailed community profiles" },
      { label: "News & Blog", href: "/blog", description: "Industry updates and trends" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Prime Asset Acquisition", href: "/services/acquisition", description: "Elite property sourcing" },
      { label: "Premium Asset Disposition", href: "/services/disposition", description: "Elite property selling" },
      { label: "Strategic Advisory", href: "/strategic-advisory", description: "Data-driven investment" },
      { label: "Golden Visa & Relocation", href: "/services/relocation", description: "Dubai Golden Visa & moving to Spain" },
    ],
  },
  {
    label: "More",
    children: [
      { label: "About Helaleh", href: "/about", description: "Our story and mission" },
      { label: "FAQs", href: "/faqs", description: "Common questions answered" },
      { label: "Contact Us", href: "/contact", description: "Get in touch" },
    ],
  },
];

function DropdownMenu({
  items,
  onClose,
}: {
  items: { label: string; href: string; description?: string }[];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
      data-testid="dropdown-menu"
    >
      <div className="bg-[#111111]/95 backdrop-blur-2xl border border-white/[0.08] rounded-xl shadow-2xl shadow-black/40 min-w-[300px] overflow-hidden">
        <div className="p-2">
          {items.map((item) => (
            <Link key={item.label} href={item.href}>
              <div
                className="group flex items-start gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-white/[0.06]"
                onClick={onClose}
                data-testid={`link-dropdown-${item.label.toLowerCase().replace(/[\s&]+/g, '-')}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-white/90 font-medium tracking-wide group-hover:text-[#D4AF37] transition-colors duration-200">
                    {item.label}
                  </p>
                  {item.description && (
                    <p className="text-[11px] text-white/30 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
                <ArrowRight
                  size={12}
                  className="text-white/0 group-hover:text-[#D4AF37] transition-all duration-200 mt-1 -translate-x-1 group-hover:translate-x-0"
                />
              </div>
            </Link>
          ))}
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      </div>
    </motion.div>
  );
}

function MobileAccordion({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link href={item.href || "/"}>
        <div
          className={`py-3 text-sm tracking-[0.1em] uppercase cursor-pointer flex items-center gap-2 ${
            item.isAdvancedSearch ? "text-[#D4AF37]/80" : "text-white/80"
          }`}
          onClick={onNavigate}
          data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s/g, '-')}`}
        >
          {item.isAdvancedSearch && <SlidersHorizontal size={13} className="text-[#D4AF37]/60" />}
          {item.label}
        </div>
      </Link>
    );
  }

  return (
    <div data-testid={`mobile-accordion-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 text-white/80 text-sm tracking-[0.1em] uppercase"
        data-testid={`button-mobile-${item.label.toLowerCase().replace(/\s/g, '-')}`}
      >
        {item.label}
        <ChevronDown
          size={16}
          className={`text-[#D4AF37] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pl-4 pb-2 space-y-1">
              {item.children.map((child) => (
                <Link key={child.label} href={child.href}>
                  <div
                    className="py-2.5 cursor-pointer group"
                    onClick={onNavigate}
                    data-testid={`link-mobile-sub-${child.label.toLowerCase().replace(/[\s&]+/g, '-')}`}
                  >
                    <p className="text-[13px] text-white/50 group-hover:text-[#D4AF37] transition-colors duration-200">
                      {child.label}
                    </p>
                    {child.description && (
                      <p className="text-[11px] text-white/20 mt-0.5">{child.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/90 backdrop-blur-2xl shadow-lg shadow-black/20"
            : "bg-[#0B0B0B]/70 backdrop-blur-xl"
        }`}
        data-testid="navbar"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between h-[72px]">
            <Link href="/">
              <div
                className="flex items-center cursor-pointer group"
                data-testid="link-home"
                aria-label="Go to home page"
              >
                <img
                  src="/helaleh-logo-transparent.png"
                  alt="Helaleh Real Estate"
                  className="h-10 md:h-12 w-auto object-contain cursor-pointer"
                />
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                  onMouseLeave={() => item.children && handleMouseLeave()}
                  data-testid={`nav-item-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {item.href && !item.children ? (
                    <Link href={item.href}>
                      <span
                        className={`flex items-center gap-1.5 px-4 py-2 text-[12px] tracking-[0.15em] uppercase transition-colors duration-300 rounded-md cursor-pointer ${
                          item.isAdvancedSearch
                            ? `${location === "/advanced-search" ? "text-[#D4AF37]" : "text-white/60 hover:text-[#D4AF37]"}`
                            : "text-white/60 hover:text-[#D4AF37]"
                        }`}
                        data-testid={`link-nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                      >
                        {item.isAdvancedSearch && (
                          <SlidersHorizontal
                            size={11}
                            className={location === "/advanced-search" ? "text-[#D4AF37]" : "text-white/30"}
                          />
                        )}
                        {item.label}
                      </span>
                    </Link>
                  ) : (
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-[12px] tracking-[0.15em] uppercase transition-colors duration-300 rounded-md ${
                        activeDropdown === item.label
                          ? "text-[#D4AF37]"
                          : "text-white/60 hover:text-white/90"
                      }`}
                      data-testid={`button-nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      {item.label}
                      {item.label === "Buy" && (
                        <span
                          className="ml-1 text-[8px] tracking-[0.2em] text-white/25 normal-case"
                          data-testid="text-buy-version"
                        >
                         
                        </span>
                      )}
                      {item.children && (
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-300 ${
                            activeDropdown === item.label ? "rotate-180 text-[#D4AF37]" : "text-white/30"
                          }`}
                        />
                      )}
                    </button>
                  )}

                  <AnimatePresence>
                    {activeDropdown === item.label && item.children && (
                      <DropdownMenu
                        items={item.children}
                        onClose={() => setActiveDropdown(null)}
                      />
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center justify-end w-[140px]" />

            <button
              className="lg:hidden text-white/80 p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div
          className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-full bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55]"
              onClick={() => setMobileOpen(false)}
              data-testid="mobile-overlay"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[380px] bg-[#0B0B0B]/98 backdrop-blur-2xl z-[60] overflow-y-auto"
              data-testid="mobile-menu"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-10">
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => { window.history.back(); setMobileOpen(false); }}
                    role="button"
                    aria-label="Go back"
                  >
                    <img
                      src="/helaleh-logo-transparent.png"
                      alt="Helaleh Real Estate"
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                    data-testid="button-mobile-close"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-1 border-b border-white/[0.06] pb-6 mb-6">
                  {navItems.map((item) => (
                    <MobileAccordion
                      key={item.label}
                      item={item}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-white/[0.06]">
                  <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase mb-3">Luxury Real Estate · Spain &amp; Dubai</p>
                  <p className="text-white/30 text-xs leading-relaxed">
                    Curating extraordinary properties for the world's most discerning individuals.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
