import React from "react";

/**
 * Brand-exclusive decorative artwork & stripping layers.
 * Smart Journey: Organic topographic contours, flowing travel route curve, mountain silhouettes.
 * Smart Tech: Fine architectural grid, minimal circuit pathways, geometric network & data-flow lines.
 * Neither brand shares decorative stripping geometry.
 */

export const SmartJourneyDecor = ({ isActive }) => (
  <div
    className={`dbc-decor dbc-decor--journey ${isActive ? "is-active" : ""}`}
    aria-hidden="true"
  >
    {/* Subtle organic topographic contours & travel route curve */}
    <svg
      className="dbc-decor-svg"
      viewBox="0 0 440 880"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <linearGradient id="sjGoldStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DE91" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjContourSoft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5DE91" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjMountainBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#315B4F" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0B211B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sjMountainFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4236" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#0B211B" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Upper-right organic topographic contour ribbons */}
      <path
        d="M250 -20 C 295 42, 355 55, 452 38"
        stroke="url(#sjContourSoft)"
        strokeWidth="1"
      />
      <path
        d="M210 -20 C 272 68, 352 96, 456 76"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.95"
      />
      <path
        d="M172 -18 C 254 96, 352 138, 460 120"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.85"
      />
      <path
        d="M286 160 C 344 188, 396 196, 458 176"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.8"
      />

      {/* Left flank gentle contour waves */}
      <path
        d="M-24 148 C 36 164, 72 214, 52 276 C 34 330, -8 358, -28 386"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.95"
      />
      <path
        d="M-24 180 C 24 196, 48 234, 30 282 C 16 320, -14 344, -28 364"
        stroke="url(#sjContourSoft)"
        strokeWidth="0.8"
      />

      {/* Signature flowing organic travel route curve */}
      <path
        d="M-16 248 C 84 184, 174 218, 258 156 C 328 104, 382 118, 456 84"
        stroke="url(#sjGoldStroke)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M-12 260 C 90 198, 178 232, 264 170 C 334 118, 386 130, 456 98"
        stroke="url(#sjGoldStroke)"
        strokeWidth="0.8"
        strokeDasharray="3 6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Minimal waypoint accents along the route */}
      <circle cx="88" cy="206" r="2.2" fill="#F5DE91" opacity="0.55" />
      <circle cx="338" cy="119" r="2.6" fill="#D4AF37" opacity="0.6" />
      <circle cx="338" cy="119" r="6" stroke="#F5DE91" strokeWidth="0.7" opacity="0.28" />

      {/* Distant mountain-inspired ridge silhouettes across lower horizon */}
      <path
        d="M-10 730 L64 676 Q84 662 104 678 L168 724 L234 664 Q256 644 278 662 L352 722 L408 686 Q426 676 450 692 L450 890 L-10 890 Z"
        fill="url(#sjMountainBack)"
      />
      <path
        d="M-10 762 Q48 732 106 756 T230 742 T364 758 T452 738 L452 890 L-10 890 Z"
        fill="url(#sjMountainFront)"
      />
      {/* Delicate gold ridge line tracing the mountain contour */}
      <path
        d="M-10 730 L64 676 Q84 662 104 678 L168 724 L234 664 Q256 644 278 662 L352 722 L408 686 Q426 676 450 692"
        stroke="#D4AF37"
        strokeWidth="0.75"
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
    {/* Fine architectural grid + minimal circuit pathways + data-flow curves */}
    <svg
      className="dbc-decor-svg"
      viewBox="0 0 440 880"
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
          <stop offset="0%" stopColor="white" stopOpacity="0.95" />
          <stop offset="65%" stopColor="white" stopOpacity="0.28" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="stGridMask">
          <rect width="440" height="880" fill="url(#stGridMaskGrad)" />
        </mask>
        <linearGradient id="stCircuitCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#42C8F5" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#1769D2" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#1769D2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stDataCurve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1769D2" stopOpacity="0" />
          <stop offset="35%" stopColor="#42C8F5" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#1769D2" stopOpacity="0.28" />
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
        d="M446 66 L372 66 L342 96 L342 152 L318 176"
        stroke="url(#stCircuitCyan)"
        strokeWidth="1.15"
        strokeLinecap="square"
      />
      <path
        d="M446 86 L388 86 L364 110 L364 184 L388 208 L446 208"
        stroke="url(#stCircuitCyan)"
        strokeWidth="0.85"
        opacity="0.72"
      />
      <circle cx="318" cy="176" r="2.6" fill="#42C8F5" opacity="0.7" />
      <circle cx="318" cy="176" r="6" stroke="#42C8F5" strokeWidth="0.75" opacity="0.32" />
      <circle cx="342" cy="96" r="2" fill="#1769D2" opacity="0.8" />

      {/* Left flank minimal digital connection lines */}
      <path
        d="M-6 138 L44 138 L72 166 L72 224 L46 250 L-6 250"
        stroke="url(#stCircuitCyan)"
        strokeWidth="1"
        opacity="0.65"
      />
      <path
        d="M-6 156 L34 156 L54 176 L54 206"
        stroke="#42C8F5"
        strokeWidth="0.8"
        opacity="0.28"
      />
      <circle cx="54" cy="206" r="2.2" fill="#42C8F5" opacity="0.6" />
      <circle cx="72" cy="166" r="2" fill="#1769D2" opacity="0.75" />

      {/* Subtle geometric data-flow curves sweeping behind lower card */}
      <path
        d="M-10 694 C 95 660, 185 732, 295 696 C 358 676, 402 684, 450 664"
        stroke="url(#stDataCurve)"
        strokeWidth="1.1"
      />
      <path
        d="M-10 718 C 110 688, 200 756, 315 718 C 372 698, 412 704, 450 686"
        stroke="url(#stDataCurve)"
        strokeWidth="0.8"
        strokeDasharray="4 6"
      />

      {/* Lower-right subtle network constellation */}
      <path
        d="M346 774 L384 748 L428 764"
        stroke="#42C8F5"
        strokeWidth="0.8"
        opacity="0.24"
      />
      <path
        d="M384 748 L398 798 L346 774"
        stroke="#1769D2"
        strokeWidth="0.8"
        opacity="0.28"
      />
      <circle cx="346" cy="774" r="2.2" fill="#42C8F5" opacity="0.45" />
      <circle cx="384" cy="748" r="2.6" fill="#42C8F5" opacity="0.55" />
      <circle cx="398" cy="798" r="2" fill="#1769D2" opacity="0.5" />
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
          opacity="0.35"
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
