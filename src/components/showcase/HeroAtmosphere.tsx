export function HeroAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle overhead silver-emerald shaft */}
      <div className="absolute inset-x-0 -top-24 mx-auto h-[420px] max-w-[920px] bg-[radial-gradient(ellipse_55%_55%_at_52%_18%,var(--hero-glow),transparent_72%)]" />

      {/* Left and right faceted halftone prism wings */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern
            id="prismHalftone"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.6" cy="1.6" r="0.95" fill="var(--prism-dot)" />
          </pattern>

          <radialGradient id="leftWingFill" cx="0%" cy="54%" r="72%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.34" />
            <stop offset="42%" stopColor="#10b981" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="rightWingFill" cx="100%" cy="52%" r="72%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.34" />
            <stop offset="42%" stopColor="#10b981" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="leftEdgeStroke" x1="0%" y1="35%" x2="100%" y2="55%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.15" />
            <stop offset="68%" stopColor="#f8fafc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="rightEdgeStroke" x1="100%" y1="35%" x2="0%" y2="55%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.15" />
            <stop offset="68%" stopColor="#f8fafc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="leftRay" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0" />
            <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>

          <mask id="leftWingFade">
            <radialGradient id="leftMaskGrad" cx="10%" cy="54%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="72%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <rect x="0" y="0" width="520" height="760" fill="url(#leftMaskGrad)" />
          </mask>

          <mask id="rightWingFade">
            <radialGradient id="rightMaskGrad" cx="90%" cy="52%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="72%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <rect x="920" y="0" width="520" height="760" fill="url(#rightMaskGrad)" />
          </mask>
        </defs>

        {/* Left faceted prism wing */}
        <g opacity="0.92">
          <polygon
            points="-20,248 338,424 -20,582"
            fill="url(#leftWingFill)"
          />
          <polygon
            points="-20,248 338,424 -20,582"
            fill="url(#prismHalftone)"
            mask="url(#leftWingFade)"
          />
          <line
            x1="-10"
            y1="254"
            x2="338"
            y2="424"
            stroke="url(#leftEdgeStroke)"
            strokeWidth="1.25"
          />
          <line
            x1="28"
            y1="556"
            x2="338"
            y2="424"
            stroke="url(#leftEdgeStroke)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <line
            x1="140"
            y1="40"
            x2="420"
            y2="520"
            stroke="url(#leftRay)"
            strokeWidth="1"
          />
        </g>

        {/* Right faceted prism wing */}
        <g opacity="0.92">
          <polygon
            points="1460,236 1098,410 1460,568"
            fill="url(#rightWingFill)"
          />
          <polygon
            points="1460,236 1098,410 1460,568"
            fill="url(#prismHalftone)"
            mask="url(#rightWingFade)"
          />
          <line
            x1="1450"
            y1="242"
            x2="1098"
            y2="410"
            stroke="url(#rightEdgeStroke)"
            strokeWidth="1.25"
          />
          <line
            x1="1410"
            y1="544"
            x2="1098"
            y2="410"
            stroke="url(#rightEdgeStroke)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <line
            x1="1280"
            y1="30"
            x2="990"
            y2="520"
            stroke="url(#leftRay)"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Bottom edge fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
