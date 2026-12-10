import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Search, X, ChevronDown, SlidersHorizontal } from "lucide-react";

const PROPERTY_TYPES = ["Apartment", "Townhouse", "Villa", "Penthouse", "Plot"];
const BEDROOMS = ["Studio", "1 Bed", "2 Beds", "3 Beds", "4 Beds", "5 Beds", "6 Beds", "7 Beds"];
const DEVELOPERS = [
  "Emaar", "Omniyat", "DAMAC", "Binghatti", "Meraas",
  "Nakheel", "Sobha Realty", "Aldar", "Select Group", "Ellington Properties",
];

export interface FilterState {
  market: string;
  propertyType: string;
  bedrooms: string;
  minPrice: string;
  maxPrice: string;
  developer: string;
  nearCompletion: boolean;
}

interface AdvancedSearchBarProps {
  /** When provided, Find button calls this instead of navigating to /buy */
  onSearch?: (filters: FilterState) => void;
}

interface DropdownRect {
  top: number;
  left: number;
  width: number;
}

function PortalDropdown({
  open,
  anchorRef,
  onClose,
  children,
}: {
  open: boolean;
  anchorRef: React.RefObject<HTMLElement | null>;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [rect, setRect] = useState<DropdownRect | null>(null);

  const measure = useCallback(() => {
    if (!anchorRef.current) return;
    const r = anchorRef.current.getBoundingClientRect();
    setRect({
      top: r.bottom + window.scrollY + 6,
      left: r.left + window.scrollX,
      width: r.width,
    });
  }, [anchorRef]);

  useEffect(() => {
    if (!open) return;
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [open, measure]);

  if (!open || !rect) return null;

  return createPortal(
    <>
      <div className="fixed inset-0" style={{ zIndex: 9998 }} onClick={onClose} />
      <div
        style={{
          position: "absolute",
          top: rect.top,
          left: rect.left,
          width: rect.width,
          zIndex: 9999,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="rounded-xl border border-white/[0.10] shadow-2xl shadow-black/80 overflow-hidden"
          style={{ background: "#131313" }}
        >
          {children}
        </motion.div>
      </div>
    </>,
    document.body
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  testId,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
  placeholder: string;
  testId: string;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const selected = options.find((o) => o.value === value);

  return (
    <div className="relative w-full lg:flex-1 lg:min-w-0">
      <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]/65 mb-2 font-medium">{label}</p>
      <button
        ref={buttonRef}
        type="button"
        data-testid={testId}
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border transition-all duration-200 text-left ${
          open
            ? "border-[#D4AF37]/55 bg-[#D4AF37]/6"
            : "border-white/[0.10] bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]"
        }`}
      >
        <span className={`text-sm tracking-wide truncate ${selected?.value ? "text-white/90" : "text-white/35"}`}>
          {selected?.value ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={13}
          className={`flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180 text-[#D4AF37]" : "text-white/30"}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <PortalDropdown open={open} anchorRef={buttonRef} onClose={() => setOpen(false)}>
            <div className="max-h-60 overflow-y-auto">
              {value && (
                <button
                  type="button"
                  onClick={() => { onChange(""); setOpen(false); }}
                  className="w-full px-4 py-2.5 text-left text-xs text-[#D4AF37]/60 hover:text-[#D4AF37] hover:bg-white/[0.04] transition-colors border-b border-white/[0.05]"
                >
                  — Clear selection —
                </button>
              )}
              {options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => { onChange(opt.value); setOpen(false); }}
                  className={`w-full px-4 py-3 text-left text-sm transition-colors duration-150 ${
                    value === opt.value
                      ? "text-[#D4AF37] bg-[#D4AF37]/10"
                      : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </PortalDropdown>
        )}
      </AnimatePresence>
    </div>
  );
}

function PriceInput({
  label,
  value,
  onChange,
  placeholder,
  testId,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  testId: string;
}) {
  return (
    <div className="relative w-full lg:flex-1 lg:min-w-0">
      <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]/65 mb-2 font-medium">{label}</p>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          data-testid={testId}
          min="0"
          className="w-full px-4 py-3.5 rounded-xl border border-white/[0.10] bg-white/[0.04] text-white/90 text-sm tracking-wide placeholder:text-white/25 focus:outline-none focus:border-[#D4AF37]/55 focus:bg-[#D4AF37]/6 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/55 transition-colors"
          >
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdvancedSearchBar({ onSearch }: AdvancedSearchBarProps = {}) {
  const [, setLocation] = useLocation();
  const [filters, setFilters] = useState<FilterState>({
    propertyType: "",
    bedrooms: "",
    market: "",
    minPrice: "",
    maxPrice: "",
    developer: "",
    nearCompletion: false,
  });

  const set = (key: keyof FilterState, value: string | boolean) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const handleFind = () => {
    if (onSearch) {
      onSearch(filters);
      return;
    }
    const params = new URLSearchParams();
    if (filters.market) params.set("market", filters.market);
    if (filters.propertyType) params.set("type", filters.propertyType);
    if (filters.bedrooms) params.set("beds", filters.bedrooms);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.developer) params.set("developer", filters.developer);
    if (filters.nearCompletion) params.set("nearCompletion", "true");
    const query = params.toString();
    setLocation(query ? `/buy?${query}` : "/buy");
  };

  const hasFilters = Object.entries(filters).some(([, v]) => v !== "" && v !== false);

  const clearAll = () => {
    const empty: FilterState = { market: "", propertyType: "", bedrooms: "", minPrice: "", maxPrice: "", developer: "", nearCompletion: false };
    setFilters(empty);
    if (onSearch) onSearch(empty);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-0"
      data-testid="advanced-search-bar"
    >
      <div
        className="relative rounded-2xl border border-[#D4AF37]/22"
        style={{
          background: "rgba(14,14,14,0.97)",
          boxShadow:
            "0 8px 48px -8px rgba(0,0,0,0.85), 0 0 0 1px rgba(212,175,55,0.07), 0 28px 64px -12px rgba(212,175,55,0.12)",
        }}
      >
        <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent pointer-events-none" />

        <div className="px-7 pt-6 pb-7">
          <div className="flex items-center gap-2.5 mb-6">
            <SlidersHorizontal size={14} className="text-[#D4AF37]/70" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#D4AF37]/70 font-medium">
              Refine Your Search
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                data-testid="button-clear-filters"
                className="ml-1 text-[10px] tracking-[0.15em] uppercase text-white/25 hover:text-white/55 transition-colors underline underline-offset-2"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-3">
            <FilterSelect
              label="Market"
              value={filters.market}
              onChange={(v) => set("market", v)}
              options={[{ label: "Spain", value: "Spain" }, { label: "Dubai", value: "Dubai" }]}
              placeholder="Spain & Dubai"
              testId="select-market"
            />
            <div className="hidden lg:block w-px self-stretch bg-white/[0.08] flex-shrink-0 mb-1" />
            <FilterSelect
              label="Property Type"
              value={filters.propertyType}
              onChange={(v) => set("propertyType", v)}
              options={PROPERTY_TYPES.map((t) => ({ label: t, value: t }))}
              placeholder="Any Type"
              testId="select-property-type"
            />
            <div className="hidden lg:block w-px self-stretch bg-white/[0.08] flex-shrink-0 mb-1" />
            <FilterSelect
              label="Bedrooms"
              value={filters.bedrooms}
              onChange={(v) => set("bedrooms", v)}
              options={BEDROOMS.map((b) => ({ label: b, value: b }))}
              placeholder="Any Beds"
              testId="select-bedrooms"
            />
            <div className="hidden lg:block w-px self-stretch bg-white/[0.08] flex-shrink-0 mb-1" />
            <PriceInput
              label={`Min Price (${filters.market === "Dubai" ? "AED" : "EUR"})`}
              value={filters.minPrice}
              onChange={(v) => set("minPrice", v)}
              placeholder={filters.market === "Dubai" ? "e.g. 5 000 000" : "e.g. 1 000 000"}
              testId="input-min-price"
            />
            <PriceInput
              label={`Max Price (${filters.market === "Dubai" ? "AED" : "EUR"})`}
              value={filters.maxPrice}
              onChange={(v) => set("maxPrice", v)}
              placeholder={filters.market === "Dubai" ? "e.g. 25 000 000" : "e.g. 5 000 000"}
              testId="input-max-price"
            />
            <div className="hidden lg:block w-px self-stretch bg-white/[0.08] flex-shrink-0 mb-1" />
            <FilterSelect
              label="Developer"
              value={filters.developer}
              onChange={(v) => set("developer", v)}
              options={DEVELOPERS.map((d) => ({ label: d, value: d }))}
              placeholder="Any Developer"
              testId="select-developer"
            />
            <div className="hidden lg:block w-px self-stretch bg-white/[0.08] flex-shrink-0 mb-1" />

            <div className="w-full lg:flex-shrink-0 lg:w-auto">
              <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]/65 mb-2 font-medium whitespace-nowrap">
                Near Completion
              </p>
              <button
                type="button"
                data-testid="toggle-near-completion"
                onClick={() => set("nearCompletion", !filters.nearCompletion)}
                className={`w-full lg:w-auto flex items-center gap-2.5 px-4 py-3.5 rounded-xl border transition-all duration-200 ${
                  filters.nearCompletion
                    ? "border-[#D4AF37]/55 bg-[#D4AF37]/10"
                    : "border-white/[0.10] bg-white/[0.04] hover:border-white/20"
                }`}
              >
                <div
                  className={`w-10 h-5 rounded-full relative transition-all duration-300 flex-shrink-0 ${
                    filters.nearCompletion ? "bg-[#D4AF37]" : "bg-white/12"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
                      filters.nearCompletion ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span
                  className={`text-sm tracking-wide whitespace-nowrap transition-colors ${
                    filters.nearCompletion ? "text-[#D4AF37]" : "text-white/35"
                  }`}
                >
                  {filters.nearCompletion ? "On" : "Off"}
                </span>
              </button>
            </div>

            <button
              type="button"
              data-testid="button-find"
              onClick={handleFind}
              className="w-full lg:w-auto lg:flex-shrink-0 flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-sm tracking-[0.16em] uppercase transition-all duration-300 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#0a0a0a] hover:scale-[1.03] active:scale-[0.98] lg:self-end"
              style={{ boxShadow: "0 4px 24px -4px rgba(212,175,55,0.45)" }}
            >
              <Search size={15} strokeWidth={2.5} />
              Find
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px rounded-b-2xl bg-gradient-to-r from-transparent via-[#D4AF37]/22 to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
}
