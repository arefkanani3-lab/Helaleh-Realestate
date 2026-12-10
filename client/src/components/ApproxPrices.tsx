import { useFxRates, convert, formatMoneyShort, normalizeCurrency, DISPLAY_CURRENCIES } from "@/lib/currency";

/** Small "≈ AED 10M · ≈ $ 2.7M" line next to a price, in the other two currencies. */
export default function ApproxPrices({ price, currency }: { price: number; currency?: string | null }) {
  const { data: fx } = useFxRates();
  const from = normalizeCurrency(currency);
  const parts = DISPLAY_CURRENCIES.filter((c) => c !== from)
    .map((c) => {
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
