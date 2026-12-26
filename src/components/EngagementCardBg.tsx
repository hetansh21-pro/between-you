/**
 * Brand-palette decorative corner glows and conceptual SVG motifs for the
 * Managed Project Delivery and Professional Network Access engagement cards (shared cleanly without top strips).
 */
export function BrokerageCardBg() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#334155]/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-8 h-28 w-28 rounded-full bg-[#0D9F6E]/[0.06] blur-xl transition-transform duration-500 group-hover:scale-110"
      />
      {/* Direct Client <-> Provider Connection Motif */}
      <svg
        viewBox="0 0 260 150"
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-28 w-auto opacity-[0.095] transition-all duration-500 group-hover:opacity-[0.16] group-hover:scale-[1.03] sm:right-7 sm:top-6 sm:h-32"
      >
        {/* Outer partner discovery halo */}
        <circle cx="192" cy="76" r="44" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="192" cy="76" r="28" fill="none" stroke="#0D9F6E" strokeWidth="2.5" />

        {/* Direct bridge path from client node to matched provider */}
        <path
          d="M44 106 C86 106, 98 76, 162 76"
          fill="none"
          stroke="#0D9F6E"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="44" y1="48" x2="152" y2="70" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="88" y1="126" x2="160" y2="86" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

        {/* Nodes */}
        <circle cx="44" cy="106" r="10" fill="#334155" />
        <circle cx="44" cy="48" r="6" fill="#334155" />
        <circle cx="88" cy="126" r="6" fill="#334155" />
        <circle cx="192" cy="76" r="14" fill="#0D9F6E" />
      </svg>
    </>
  );
}

export function ManagedCardBg({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const isLight = variant === "light";

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110 ${
          isLight ? "bg-[#334155]/[0.06]" : "bg-[#3860FF]/20"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-8 -bottom-10 h-32 w-32 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110 ${
          isLight ? "bg-[#0D9F6E]/[0.06]" : "bg-[#0D9F6E]/18"
        }`}
      />
      {/* Architectural Project Orchestration Shield & Concentric Orbit Blueprint (no bars) */}
      <svg
        viewBox="0 0 220 140"
        aria-hidden="true"
        className={`pointer-events-none absolute right-5 top-5 h-28 w-auto transition-all duration-500 group-hover:scale-[1.03] sm:right-7 sm:top-6 sm:h-32 ${
          isLight
            ? "opacity-[0.11] group-hover:opacity-[0.18]"
            : "opacity-[0.18] group-hover:opacity-[0.26]"
        }`}
      >
        {/* Concentric project oversight orbits */}
        <circle
          cx="148"
          cy="64"
          r="52"
          fill="none"
          stroke={isLight ? "#334155" : "#93B0FF"}
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle
          cx="148"
          cy="64"
          r="36"
          fill="none"
          stroke={isLight ? "#334155" : "#93B0FF"}
          strokeWidth="1.5"
        />

        {/* Coordinated team nodes along the outer orbit */}
        <circle cx="98" cy="48" r="4.5" fill={isLight ? "#334155" : "#93B0FF"} />
        <circle cx="152" cy="12" r="4.5" fill={isLight ? "#0D9F6E" : "#39B54E"} />
        <circle cx="196" cy="82" r="4.5" fill={isLight ? "#334155" : "#93B0FF"} />
        <circle cx="112" cy="102" r="4" fill={isLight ? "#334155" : "#93B0FF"} />

        {/* Central Shield / Quality Oversight Crest */}
        <path
          d="M148 40 L166 47 V63 C166 75 158 84 148 89 C138 84 130 75 130 63 V47 Z"
          fill="#0D9F6E"
          fillOpacity={isLight ? "0.18" : "0.22"}
          stroke={isLight ? "#0D9F6E" : "#39B54E"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M141 64 L146 69 L156 59"
          fill="none"
          stroke={isLight ? "#0D9F6E" : "#FFFFFF"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}

/**
 * Tailored top-right brand-palette background motifs for the Mission, Vision,
 * and Approach cards on /about (without any top border line).
 */
export function AboutPillarBg({
  kind,
}: {
  kind: "mission" | "vision" | "approach";
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#334155]/[0.06] blur-2xl transition-transform duration-500 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -bottom-8 h-24 w-24 rounded-full bg-[#0D9F6E]/[0.06] blur-xl transition-transform duration-500 group-hover:scale-110"
      />

      {kind === "mission" && (
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-24 w-auto opacity-[0.11] transition-all duration-500 group-hover:opacity-[0.18] group-hover:scale-[1.03]"
        >
          <circle cx="122" cy="54" r="42" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="122" cy="54" r="27" fill="none" stroke="#334155" strokeWidth="1.8" />
          <circle cx="122" cy="54" r="11" fill="#0D9F6E" fillOpacity="0.3" stroke="#0D9F6E" strokeWidth="2" />
          <circle cx="122" cy="54" r="4" fill="#0D9F6E" />
          <line x1="68" y1="92" x2="112" y2="61" stroke="#0D9F6E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {kind === "vision" && (
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-24 w-auto opacity-[0.11] transition-all duration-500 group-hover:opacity-[0.18] group-hover:scale-[1.03]"
        >
          {/* Expanding horizon wave representing broader regional and national reach */}
          <path d="M24 94 Q78 24 156 32" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M58 98 Q102 52 162 66" fill="none" stroke="#0D9F6E" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
          <circle cx="24" cy="94" r="5" fill="#0D9F6E" />
          <circle cx="106" cy="46" r="4" fill="#334155" />
          <circle cx="156" cy="32" r="8" fill="#334155" fillOpacity="0.2" stroke="#334155" strokeWidth="2" />
          <circle cx="162" cy="66" r="5.5" fill="#0D9F6E" />
        </svg>
      )}

      {kind === "approach" && (
        <svg
          viewBox="0 0 180 120"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-24 w-auto opacity-[0.11] transition-all duration-500 group-hover:opacity-[0.18] group-hover:scale-[1.03]"
        >
          {/* Calibrated alignment compass & cardinal ticks */}
          <circle cx="124" cy="54" r="38" fill="none" stroke="#334155" strokeWidth="1.5" />
          <line x1="124" y1="10" x2="124" y2="24" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="124" y1="84" x2="124" y2="98" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="54" x2="94" y2="54" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="154" y1="54" x2="168" y2="54" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <polygon points="124,28 133,54 124,49 115,54" fill="#0D9F6E" />
          <polygon points="124,80 133,54 124,59 115,54" fill="#334155" fillOpacity="0.45" />
        </svg>
      )}
    </>
  );
}

/**
 * Architectural dot-mesh surface, watermark step numeral (01-03), and
 * pillar-specific visual graphic for the 3 flagship homepage cards.
 */
export function HomePillarCardBg({ index }: { index: number }) {
  const numLabel = String(index + 1).padStart(2, "0");

  return (
    <>
      {/* Subtle architectural dot matrix masked into top-right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(37, 72, 184, 0.14) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at 92% 18%, black 0%, rgba(0,0,0,0.45) 38%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 92% 18%, black 0%, rgba(0,0,0,0.45) 38%, transparent 72%)",
        }}
      />

      {/* Gentle bottom-right brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#0D9F6E]/[0.07] blur-2xl transition-transform duration-500 group-hover:scale-125"
      />

      {/* Oversized Subtle Architectural Pillar Numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-3 select-none text-5xl font-extrabold tracking-tight text-[#334155]/[0.065] transition-colors duration-500 group-hover:text-[#0D9F6E]/[0.14]"
      >
        {numLabel}
      </span>

      {/* Distinct Minimal Visual Motif per Pillar */}
      {index === 0 && (
        <svg
          viewBox="0 0 180 90"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-2 h-16 w-auto opacity-[0.13] transition-all duration-500 group-hover:opacity-[0.22] group-hover:translate-x-[-2px]"
        >
          <path d="M18 22 Q68 22 96 45" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 45 H96" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 68 Q68 68 96 45" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="96" y1="45" x2="152" y2="45" stroke="#0D9F6E" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="96" cy="45" r="7" fill="#0D9F6E" />
          <circle cx="152" cy="45" r="9" fill="none" stroke="#0D9F6E" strokeWidth="2" />
        </svg>
      )}

      {index === 1 && (
        <svg
          viewBox="0 0 180 90"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-2 h-16 w-auto opacity-[0.13] transition-all duration-500 group-hover:opacity-[0.22] group-hover:scale-[1.04]"
        >
          <circle cx="92" cy="46" r="24" fill="none" stroke="#334155" strokeWidth="2" />
          <circle cx="122" cy="46" r="24" fill="none" stroke="#0D9F6E" strokeWidth="2" />
          <circle cx="107" cy="46" r="9" fill="#0D9F6E" fillOpacity="0.25" />
          <path
            d="M102 46 L105.5 49.5 L112 43"
            fill="none"
            stroke="#0D9F6E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {index === 2 && (
        <svg
          viewBox="0 0 180 90"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-2 h-16 w-auto opacity-[0.13] transition-all duration-500 group-hover:opacity-[0.22] group-hover:translate-y-[-2px]"
        >
          <path
            d="M28 66 H64 V46 H102 V26 H142"
            fill="none"
            stroke="#334155"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="46" r="4" fill="#334155" />
          <circle cx="102" cy="26" r="4" fill="#334155" />
          <circle cx="144" cy="26" r="8" fill="#0D9F6E" fillOpacity="0.25" stroke="#0D9F6E" strokeWidth="2" />
          <path
            d="M140 26 L143 29 L148 23.5"
            fill="none"
            stroke="#0D9F6E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );
}
