/**
 * Decorative drawing beside the order form: a stack of books with a pencil
 * and a graduation cap on top. Purely visual (hidden from screen readers).
 */
export default function AcademicArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 390" aria-hidden focusable="false" className={className}>
      <defs>
        <linearGradient id="aa-navy" x1="0" x2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#172554" />
        </linearGradient>
        <linearGradient id="aa-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#e3b53a" />
          <stop offset="1" stopColor="#b8860b" />
        </linearGradient>
        <linearGradient id="aa-orange" x1="0" x2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#e8590c" />
        </linearGradient>
        <linearGradient id="aa-cap" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#26335f" />
          <stop offset="1" stopColor="#0b1022" />
        </linearGradient>
      </defs>

      {/* shadow */}
      <ellipse cx="210" cy="372" rx="190" ry="14" fill="#0f172a" opacity="0.1" />

      {/* bottom book (navy) */}
      <rect x="20" y="280" width="380" height="76" rx="10" fill="url(#aa-navy)" />
      <rect x="40" y="291" width="350" height="54" rx="4" fill="#f8f5ec" />
      <path d="M45 304h340M45 318h340M45 332h340" stroke="#e4dcc8" strokeWidth="3" />
      <rect x="20" y="280" width="34" height="76" rx="8" fill="#16244f" />
      <rect x="28" y="304" width="18" height="28" rx="3" fill="url(#aa-gold)" />

      {/* middle book (orange) */}
      <g transform="rotate(-3 210 245)">
        <rect x="50" y="208" width="330" height="72" rx="10" fill="url(#aa-orange)" />
        <rect x="68" y="219" width="302" height="50" rx="4" fill="#fffaf0" />
        <path d="M72 232h294M72 244h294M72 256h294" stroke="#efe3c9" strokeWidth="3" />
      </g>

      {/* top book (gold) */}
      <g transform="rotate(2 205 175)">
        <rect x="36" y="142" width="340" height="66" rx="10" fill="url(#aa-gold)" />
        <rect x="54" y="152" width="312" height="46" rx="4" fill="#fdfbf5" />
        <path d="M58 166h304M58 179h304" stroke="#ece2c8" strokeWidth="3" />
      </g>

      {/* pencil leaning on the stack */}
      <g transform="rotate(-24 36 250)">
        <rect x="6" y="150" width="18" height="150" rx="3" fill="#ffd43b" />
        <rect x="6" y="150" width="18" height="14" fill="#f06595" />
        <rect x="6" y="164" width="18" height="5" fill="#cbd5e1" />
        <path d="M6 300 l9 24 l9-24z" fill="#f4dfc0" />
        <path d="M11.5 314 l3.5 10 l3.5-10z" fill="#1f2937" />
      </g>

      {/* graduation cap on top */}
      <g transform="translate(40 18) rotate(-6 120 70)">
        <path d="M70 124 v-30 l65 23 l65 -23 v30 c0 15 -30 26 -65 26 s-65 -11 -65 -26z" fill="#141c38" />
        <path d="M10 70 L135 22 L260 70 L135 118 Z" fill="url(#aa-cap)" />
        <circle cx="135" cy="70" r="7" fill="url(#aa-gold)" />
        <path d="M135 70 L228 96 L228 146" stroke="url(#aa-gold)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M220 142 h16 l-3 28 h-10z" fill="url(#aa-gold)" />
      </g>

      {/* sparkles */}
      <path d="M392 120 l5 12 12 5 -12 5 -5 12 -5-12 -12-5 12-5z" fill="url(#aa-gold)" opacity="0.85" />
      <path d="M18 92 l3.5 8 8 3.5 -8 3.5 -3.5 8 -3.5-8 -8-3.5 8-3.5z" fill="#6366f1" opacity="0.55" />
    </svg>
  );
}
