import React from "react";

/**
 * Brand-exclusive decorative artwork & stripping layers.
 * Smart Journey: Subtle Mount Bromo & Batok caldera ridge, Kawah Ijen crater contour,
 *                organic topographic lines, and flowing travel route curves.
 * Smart Tech: Fine architectural grid, minimal circuit pathways, network nodes,
 *             and geometric data-flow curves.
 */

export const SmartJourneyDecor = ({ isActive }) => (
  <div
    className={`dbc-decor dbc-decor--journey ${isActive ? "is-active" : ""}`}
    aria-hidden="true"
  >
    <svg
      className="dbc-decor-svg"
      viewBox="0 0 440 900"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <linearGradient id="sjGoldStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DE91" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjContourSoft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5DE91" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjBromoBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#315B4F" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0B211B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjIjenFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4438" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#0B211B" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id="sjSunriseGlow" cx="50%" cy="78%" r="42%">
          <stop offset="0%" stopColor="#F5DE91" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#0B211B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Upper-right organic topographic contours */}
      <path
        d="M250 -20 C 296 42, 356 56, 452 38"
        stroke="url(#sjContourSoft)"
        strokeWidth="1"
      />
      <path
        d="M208 -20 C 272 68, 352 96, 456 76"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.9"
      />
      <path
        d="M170 -18 C 254 96, 352 138, 460 120"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.8"
      />

      {/* Left flank gentle elevation waves */}
      <path
        d="M-24 148 C 36 164, 70 214, 50 276 C 32 330, -8 358, -28 386"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.95"
      />
      <path
        d="M-24 180 C 24 196, 46 234, 28 282 C 14 320, -14 344, -28 364"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.8"
      />

      {/* Signature flowing organic travel route curve */}
      <path
        d="M-16 244 C 84 180, 174 214, 258 152 C 328 100, 382 114, 456 80"
        stroke="url(#sjGoldStroke)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M-12 256 C 90 194, 178 228, 264 166 C 334 114, 386 126, 456 94"
        stroke="url(#sjGoldStroke)"
        strokeWidth="0.75"
        strokeDasharray="3 6"
        strokeLinecap="round"
        opacity="0.68"
      />

      {/* Minimal route waypoint markers */}
      <circle cx="88" cy="202" r="2.1" fill="#F5DE91" opacity="0.52" />
      <circle cx="338" cy="115" r="2.5" fill="#D4AF37" opacity="0.58" />
      <circle cx="338" cy="115" r="6" stroke="#F5DE91" strokeWidth="0.7" opacity="0.26" />

      {/* Subtle golden morning horizon mist over Bromo & Ijen silhouettes */}
      <rect x="0" y="610" width="440" height="290" fill="url(#sjSunriseGlow)" />

      {/* Mount Bromo caldera + symmetrical Mount Batok peak + distant Semeru ridge */}
      <path
        d="M-10 760 L48 726 Q66 716 84 726 L124 748 L174 688 Q186 675 198 688 L234 732 L262 718 Q284 708 302 722 L336 742 L386 696 Q400 684 414 696 L454 734 L454 900 L-10 900 Z"
        fill="url(#sjBromoBack)"
      />
      {/* Delicate gold elevation line along Bromo & Batok ridge */}
      <path
        d="M-10 760 L48 726 Q66 716 84 726 L124 748 L174 688 Q186 675 198 688 L234 732 L262 718 Q284 708 302 722 L336 742 L386 696 Q400 684 414 696 L454 734"
        stroke="#D4AF37"
        strokeWidth="0.75"
        opacity="0.24"
      />

      {/* Foreground Kawah Ijen crater basin curve & serene valley contour */}
      <path
        d="M-10 792 Q54 758 118 778 Q174 796 228 772 Q294 744 358 776 Q404 798 454 770 L454 900 L-10 900 Z"
        fill="url(#sjIjenFront)"
      />
      {/* Fine crater mist arc hinting at Ijen crater serenity */}
      <path
        d="M148 784 Q188 796 226 782"
        stroke="#F5DE91"
        strokeWidth="0.7"
        strokeDasharray="2 4"
        opacity="0.22"
      />
    </svg>
  </div>
);

export const SmartTechDecor = ({ isActive }) => (
  <div
    className={`dbc-decor dbc-decor--tech ${isActive ? "is-active" : ""}`}
    aria-hidden="true"
  >
    <svg
      className="dbc-decor-svg"
      viewBox="0 0 440 900"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <pattern
          id="stFineGrid"
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="#42C8F5"
            strokeWidth="0.6"
            opacity="0.14"
          />
        </pattern>
        <radialGradient id="stGridMaskGrad" cx="50%" cy="22%" r="58%">
          <stop offset="0%" stopColor="white" stopOpacity="0.92" />
          <stop offset="65%" stopColor="white" stopOpacity="0.26" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="stGridMask">
          <rect width="440" height="900" fill="url(#stGridMaskGrad)" />
        </mask>
        <linearGradient id="stCircuitCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#42C8F5" stopOpacity="0.54" />
          <stop offset="55%" stopColor="#1769D2" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1769D2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stDataCurve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1769D2" stopOpacity="0" />
          <stop offset="35%" stopColor="#42C8F5" stopOpacity="0.32" />
          <stop offset="70%" stopColor="#1769D2" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#42C8F5" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Masked fine architectural engineering grid */}
      <rect
        width="440"
        height="520"
        fill="url(#stFineGrid)"
        mask="url(#stGridMask)"
      />

      {/* Top-right minimal orthogonal circuit pathways */}
      <path
        d="M446 64 L372 64 L342 94 L342 150 L318 174"
        stroke="url(#stCircuitCyan)"
        strokeWidth="1.1"
        strokeLinecap="square"
      />
      <path
        d="M446 84 L388 84 L364 108 L364 182 L388 206 L446 206"
        stroke="url(#stCircuitCyan)"
        strokeWidth="0.82"
        opacity="0.7"
      />
      <circle cx="318" cy="174" r="2.5" fill="#42C8F5" opacity="0.68" />
      <circle cx="318" cy="174" r="6" stroke="#42C8F5" strokeWidth="0.75" opacity="0.3" />
      <circle cx="342" cy="94" r="2" fill="#1769D2" opacity="0.78" />

      {/* Left flank minimal digital connection lines */}
      <path
        d="M-6 136 L44 136 L72 164 L72 222 L46 248 L-6 248"
        stroke="url(#stCircuitCyan)"
        strokeWidth="0.95"
        opacity="0.62"
      />
      <path
        d="M-6 154 L34 154 L54 174 L54 204"
        stroke="#42C8F5"
        strokeWidth="0.78"
        opacity="0.26"
      />
      <circle cx="54" cy="204" r="2.1" fill="#42C8F5" opacity="0.58" />
      <circle cx="72" cy="164" r="2" fill="#1769D2" opacity="0.72" />

      {/* Subtle geometric data-flow curves sweeping behind lower card */}
      <path
        d="M-10 714 C 95 680, 185 752, 295 716 C 358 696, 402 704, 450 684"
        stroke="url(#stDataCurve)"
        strokeWidth="1.05"
      />
      <path
        d="M-10 738 C 110 708, 200 776, 315 738 C 372 718, 412 724, 450 706"
        stroke="url(#stDataCurve)"
        strokeWidth="0.78"
        strokeDasharray="4 6"
      />

      {/* Lower-right subtle network constellation */}
      <path
        d="M346 794 L384 768 L428 784"
        stroke="#42C8F5"
        strokeWidth="0.8"
        opacity="0.22"
      />
      <path
        d="M384 768 L398 818 L346 794"
        stroke="#1769D2"
        strokeWidth="0.8"
        opacity="0.26"
      />
      <circle cx="346" cy="794" r="2.1" fill="#42C8F5" opacity="0.44" />
      <circle cx="384" cy="768" r="2.5" fill="#42C8F5" opacity="0.52" />
      <circle cx="398" cy="818" r="2" fill="#1769D2" opacity="0.48" />
    </svg>
  </div>
);

/**
 * Brand-specific circular portrait architectural frame accent
 */
export const PortraitHaloAccent = ({ themeKey }) => {
  if (themeKey === "smart-tech") {
    return (
      <svg
        className="dbc-portrait-halo"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="90"
          cy="90"
          r="85"
          stroke="#42C8F5"
          strokeWidth="0.9"
          strokeDasharray="24 14 6 14"
          opacity="0.42"
        />
        <circle
          cx="90"
          cy="90"
          r="79"
          stroke="#1769D2"
          strokeWidth="0.75"
          opacity="0.34"
        />
        <circle cx="175" cy="90" r="2.4" fill="#42C8F5" opacity="0.75" />
        <circle cx="5" cy="90" r="2.4" fill="#42C8F5" opacity="0.75" />
      </svg>
    );
  }

  return (
    <svg
      className="dbc-portrait-halo"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="90"
        cy="90"
        r="85"
        stroke="#D4AF37"
        strokeWidth="0.85"
        strokeDasharray="68 18"
        opacity="0.38"
      />
      <circle cx="90" cy="5" r="2.2" fill="#F5DE91" opacity="0.65" />
      <circle cx="90" cy="175" r="2.2" fill="#D4AF37" opacity="0.55" />
    </svg>
  );
};
