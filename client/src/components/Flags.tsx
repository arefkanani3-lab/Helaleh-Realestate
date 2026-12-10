/** Inline SVG flags (emoji flags don't render on Windows). */
type FlagProps = { className?: string; title?: string };

export function FlagSpain({ className = "w-9 h-6", title = "Spain" }: FlagProps) {
  return (
    <svg viewBox="0 0 750 500" className={className} role="img" aria-label={title}>
      <rect width="750" height="500" fill="#AA151B" />
      <rect y="125" width="750" height="250" fill="#F1BF00" />
    </svg>
  );
}

export function FlagUAE({ className = "w-9 h-6", title = "United Arab Emirates" }: FlagProps) {
  return (
    <svg viewBox="0 0 12 6" className={className} role="img" aria-label={title}>
      <rect width="12" height="2" fill="#00732F" />
      <rect y="2" width="12" height="2" fill="#FFFFFF" />
      <rect y="4" width="12" height="2" fill="#000000" />
      <rect width="3" height="6" fill="#FF0000" />
    </svg>
  );
}
