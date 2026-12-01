/**
 * Jojo's Fashion House wordmark: "JO" over "JO" split by a rule,
 * with "FASHION HOUSE" running down the right-hand side.
 */
export function JojoLogo({ className = "", title = "Jojo's Fashion House" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 118 146" className={className} role="img" fill="currentColor">
      <title>{title}</title>
      <g style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontWeight: 600 }}>
        <text x="0" y="58" fontSize="66" letterSpacing="2">JO</text>
        <rect x="2" y="69" width="88" height="5" />
        <text x="0" y="140" fontSize="66" letterSpacing="2">JO</text>
        <text
          x="0"
          y="0"
          fontSize="13.4"
          letterSpacing="2.2"
          fontWeight={500}
          transform="translate(101 6) rotate(90)"
        >
          FASHION HOUSE
        </text>
      </g>
    </svg>
  );
}
