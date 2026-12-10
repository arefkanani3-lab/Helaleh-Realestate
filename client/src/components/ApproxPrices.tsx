import { useFxRates, convert, formatMoneyShort, normalizeCurrency, DISPLAY_CURRENCIES, type Currency } from "@/lib/currency";

/** Secondary price line in the other currencies, e.g. "AED 8.5M · ≈ $ 2.3M". The original price is exact. */
export default function ApproxPrices({ price, currency, main = "EUR" }: { price: number; currency?: string | null; main?: Currency }) {
  const { data: fx } = useFxRates();
  const from = normalizeCurrency(currency);
  const parts = DISPLAY_CURRENCIES.filter((c) => c !== main)
    .map((c) => {
      if (c === from) return formatMoneyShort(price, from);
      const v = convert(price, from, c, fx);
      return v == null ? null : `≈ ${formatMoneyShort(v, c)}`;
    })
    .filter(Boolean);
  if (!price || parts.length === 0) return null;
  return (
    <span className="text-xs text-white/40 tracking-wide" data-testid="text-approx-prices">
      {parts.join(" · ")}
    </span>
  );
}
