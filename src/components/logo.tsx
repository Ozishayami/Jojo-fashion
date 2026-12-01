/**
 * Jojo's Fashion monogram: an angular J + F that meet in a shield point,
 * topped with a small crown. Uses currentColor so it inherits text colour.
 */
export function Monogram({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 116" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="currentColor">
      {title && <title>{title}</title>}
      {/* crown */}
      <path d="M24 26 L19 11 L35 19 L50 6 L65 19 L81 11 L76 26 Z" />
      <circle cx="19" cy="9" r="3.6" />
      <circle cx="50" cy="4.5" r="3.6" />
      <circle cx="81" cy="9" r="3.6" />
      {/* J: top bar, stem and pointed hook */}
      <path d="M12 32 H47 V112 L12 66 H23 L36 83 V44 H12 Z" />
      {/* F: stem with pointed foot, two arms */}
      <path d="M53 32 H89 V44 H64 V57 H84 V68 H64 V89 L53 112 Z" />
    </svg>
  );
}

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
