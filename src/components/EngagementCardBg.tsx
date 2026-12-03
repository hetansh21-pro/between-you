/**
 * Brand-palette decorative corner glows and conceptual SVG motifs for the
 * Brokerage and Managed Service engagement cards (shared cleanly without top strips).
 */
export function BrokerageCardBg() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#0033FC]/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-8 h-28 w-28 rounded-full bg-[#15A82B]/[0.06] blur-xl transition-transform duration-500 group-hover:scale-110"
      />
      {/* Direct Client <-> Provider Connection Motif */}
      <svg
        viewBox="0 0 260 150"
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-28 w-auto opacity-[0.095] transition-all duration-500 group-hover:opacity-[0.16] group-hover:scale-[1.03] sm:right-7 sm:top-6 sm:h-32"
      >
        {/* Outer vetted partner search halo */}
        <circle cx="192" cy="76" r="44" fill="none" stroke="#0033FC" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="192" cy="76" r="28" fill="none" stroke="#15A82B" strokeWidth="2.5" />

        {/* Direct bridge path from client node to matched provider */}
        <path
          d="M44 106 C86 106, 98 76, 162 76"
          fill="none"
          stroke="#15A82B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="44" y1="48" x2="152" y2="70" stroke="#2548B8" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="88" y1="126" x2="160" y2="86" stroke="#2548B8" strokeWidth="2" strokeDasharray="4 4" />

        {/* Nodes */}
        <circle cx="44" cy="106" r="10" fill="#2548B8" />
        <circle cx="44" cy="48" r="6" fill="#0033FC" />
        <circle cx="88" cy="126" r="6" fill="#2548B8" />
        <circle cx="192" cy="76" r="14" fill="#15A82B" />
      </svg>
    </>
  );
}

export function ManagedCardBg() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#3860FF]/20 blur-2xl transition-transform duration-500 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-8 -bottom-10 h-32 w-32 rounded-full bg-[#15A82B]/18 blur-2xl transition-transform duration-500 group-hover:scale-110"
      />
      {/* Architectural Project Orchestration Shield & Concentric Orbit Blueprint (no bars) */}
      <svg
        viewBox="0 0 220 140"
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-28 w-auto opacity-[0.18] transition-all duration-500 group-hover:opacity-[0.26] group-hover:scale-[1.03] sm:right-7 sm:top-6 sm:h-32"
      >
        {/* Concentric project oversight orbits */}
        <circle
          cx="148"
          cy="64"
          r="52"
          fill="none"
          stroke="#93B0FF"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle
          cx="148"
          cy="64"
          r="36"
          fill="none"
          stroke="#93B0FF"
          strokeWidth="1.5"
        />

        {/* Coordinated team nodes along the outer orbit */}
        <circle cx="98" cy="48" r="4.5" fill="#93B0FF" />
        <circle cx="152" cy="12" r="4.5" fill="#39B54E" />
        <circle cx="196" cy="82" r="4.5" fill="#93B0FF" />
        <circle cx="112" cy="102" r="4" fill="#93B0FF" />

        {/* Central Shield / Quality Oversight Crest */}
        <path
          d="M148 40 L166 47 V63 C166 75 158 84 148 89 C138 84 130 75 130 63 V47 Z"
          fill="#15A82B"
          fillOpacity="0.22"
          stroke="#39B54E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M141 64 L146 69 L156 59"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}
