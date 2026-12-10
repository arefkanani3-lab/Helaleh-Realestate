import { useQuery } from "@tanstack/react-query";

/**
 * Currency handling for a Spain + Dubai site.
 * - Every property keeps its own currency (EUR for Spain, AED for Dubai).
 * - Visitors can view prices converted to EUR / AED / USD.
 * - AED is pegged to USD (3.6725). EUR rates come from the European Central Bank
 *   via /api/fx (refreshed by the server about twice a day).
 * - If rates are unavailable, prices are shown only in their original currency.
 */

export type Currency = "EUR" | "AED" | "USD";
export const DISPLAY_CURRENCIES: Currency[] = ["EUR", "USD", "AED"];
/** Site-wide default display currency. */
export const DEFAULT_CURRENCY: Currency = "EUR";
export const AED_PER_USD = 3.6725;

export interface FxRates {
  base: "EUR";
  date: string;
  rates: { EUR: 1; USD: number; AED: number };
}

export function useFxRates() {
  return useQuery<FxRates | null>({
    queryKey: ["/api/fx"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/fx");
        if (!res.ok) return null;
        const data = await res.json();
        return data && data.rates && data.rates.USD ? (data as FxRates) : null;
      } catch {
        return null;
      }
    },
    staleTime: 6 * 60 * 60 * 1000,
    retry: false,
  });
}

export function normalizeCurrency(c?: string | null): Currency {
  const v = (c || "AED").toUpperCase();
  return v === "EUR" || v === "USD" ? v : "AED";
}

/** Convert between currencies using rates relative to EUR. Returns null if not possible. */
export function convert(amount: number, from: string, to: Currency, fx?: FxRates | null): number | null {
  const f = normalizeCurrency(from);
  if (f === to) return amount;
  // AED <-> USD never needs live rates (fixed peg)
  if (f === "AED" && to === "USD") return amount / AED_PER_USD;
  if (f === "USD" && to === "AED") return amount * AED_PER_USD;
  if (!fx) return null;
  const inEur = amount / fx.rates[f];
  return inEur * fx.rates[to];
}

const SYMBOL: Record<Currency, string> = { EUR: "€", AED: "AED", USD: "$" };

/** Full price, e.g. "€ 2,450,000" or "AED 8,500,000". */
export function formatMoney(amount: number, currency: string): string {
  const c = normalizeCurrency(currency);
  return `${SYMBOL[c]} ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(amount))}`;
}

/** Short price, e.g. "€ 2.5M" or "AED 850K". */
export function formatMoneyShort(amount: number, currency: string): string {
  const c = normalizeCurrency(currency);
  if (amount >= 1_000_000) return `${SYMBOL[c]} ${(amount / 1_000_000).toFixed(amount >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (amount >= 1_000) return `${SYMBOL[c]} ${Math.round(amount / 1_000)}K`;
  return formatMoney(amount, c);
}

/**
 * Price in the visitor's chosen currency. Falls back to the original price when
 * a conversion isn't available. Converted prices are marked with "≈".
 */
export function displayPrice(
  amount: number,
  from: string,
  to: Currency | "ORIGINAL",
  fx?: FxRates | null,
  short = true,
): string {
  const fmt = short ? formatMoneyShort : formatMoney;
  const f = normalizeCurrency(from);
  if (to === "ORIGINAL" || to === f) return fmt(amount, f);
  const v = convert(amount, f, to, fx);
  return v == null ? fmt(amount, f) : `≈ ${fmt(v, to)}`;
}

/** Which market a property belongs to. */
export type Market = "Spain" | "Dubai";
export function propertyMarket(p: { currency?: string | null; country?: string | null }): Market {
  if (p.country) return /spain|españa/i.test(p.country) ? "Spain" : "Dubai";
  return normalizeCurrency(p.currency) === "EUR" ? "Spain" : "Dubai";
}

/** Area: Spain listings show m², Dubai listings show sqft (data is stored in sqft). */
export function formatArea(sqft: number, market: Market): string {
  if (!sqft) return "";
  if (market === "Spain") return `${Math.round(sqft / 10.7639).toLocaleString("en-US")} m²`;
  return `${sqft.toLocaleString("en-US")} sqft`;
}

/** Dubai Golden Visa: property worth AED 2M or more, Dubai only. */
export function qualifiesForGoldenVisa(p: { price: number; currency?: string | null; country?: string | null }): boolean {
  return propertyMarket(p) === "Dubai" && normalizeCurrency(p.currency) === "AED" && p.price >= 2_000_000;
}

/**
 * Main price in the chosen display currency, plus the original price when it differs
 * (e.g. main "≈ € 2M", sub "AED 8.5M"). Dubai listings always keep their AED price visible.
 */
export function priceLines(
  amount: number,
  from: string,
  to: Currency,
  fx?: FxRates | null,
  short = true,
): { main: string; sub: string | null } {
  const f = normalizeCurrency(from);
  const fmt = short ? formatMoneyShort : formatMoney;
  if (f === to) return { main: fmt(amount, f), sub: null };
  const raw = convert(amount, f, to, fx);
  if (raw == null) return { main: fmt(amount, f), sub: null };
  // Converted prices are approximate: round to a clean figure.
  const v = raw >= 1_000_000 ? Math.round(raw / 10_000) * 10_000 : Math.round(raw / 1_000) * 1_000;
  return { main: `≈ ${fmt(v, to)}`, sub: fmt(amount, f) };
}
