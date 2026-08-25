import React from "react";

// Full-color official brand payment logos with high contrast against white badges.

const Visa = () => (
  <svg
    viewBox="0 0 50 16"
    className="pm-svg"
    role="img"
    aria-label="Visa"
  >
    <text
      x="25"
      y="13.5"
      textAnchor="middle"
      fontFamily="'Trebuchet MS', 'Arial Black', Arial, sans-serif"
      fontSize="15"
      fontStyle="italic"
      fontWeight="900"
      letterSpacing="0.8"
      fill="#1A1F71"
    >
      VISA
    </text>
  </svg>
);

const Mastercard = () => (
  <svg
    viewBox="0 0 40 24"
    className="pm-svg"
    role="img"
    aria-label="Mastercard"
  >
    <circle cx="15" cy="12" r="9" fill="#EB001B" />
    <circle cx="25" cy="12" r="9" fill="#F79E1B" />
    <path
      d="M20 5.2a9 9 0 0 1 0 13.6 9 9 0 0 1 0-13.6z"
      fill="#FF5F00"
    />
  </svg>
);

const Jcb = () => (
  <svg
    viewBox="0 0 46 20"
    className="pm-svg"
    role="img"
    aria-label="JCB"
  >
    <defs>
      <linearGradient id="jcbBlue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0E4EA2" />
        <stop offset="100%" stopColor="#002D62" />
      </linearGradient>
      <linearGradient id="jcbRed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E60012" />
        <stop offset="100%" stopColor="#A5000C" />
      </linearGradient>
      <linearGradient id="jcbGreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#008837" />
        <stop offset="100%" stopColor="#005A24" />
      </linearGradient>
    </defs>
    <rect x="1" y="2" width="13" height="16" rx="3.5" fill="url(#jcbBlue)" />
    <rect x="16.5" y="2" width="13" height="16" rx="3.5" fill="url(#jcbRed)" />
    <rect x="32" y="2" width="13" height="16" rx="3.5" fill="url(#jcbGreen)" />
    <text x="7.5" y="14" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="10" fontWeight="900" fill="#ffffff">J</text>
    <text x="23" y="14" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="10" fontWeight="900" fill="#ffffff">C</text>
    <text x="38.5" y="14" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="10" fontWeight="900" fill="#ffffff">B</text>
  </svg>
);

const Qris = () => (
  <svg
    viewBox="0 0 54 18"
    className="pm-svg"
    role="img"
    aria-label="QRIS"
  >
    <text
      x="27"
      y="14"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="13"
      fontWeight="900"
      letterSpacing="0.6"
      fill="#D3212C"
    >
      QRIS
    </text>
  </svg>
);

const Alipay = () => (
  <svg
    viewBox="0 0 60 18"
    className="pm-svg"
    role="img"
    aria-label="Alipay"
  >
    <path
      d="M10 2.5C5.8 2.5 2.5 5.8 2.5 10s3.3 7.5 7.5 7.5 7.5-3.3 7.5-7.5-3.3-7.5-7.5-7.5zm2.8 10.8c-.8.5-1.9.8-3.1.8-2.6 0-4.3-1.4-4.3-3.4 0-1.8 1.4-3.1 3.5-3.1 1.2 0 2.2.3 2.8.8l-1 1.5c-.5-.3-1.1-.5-1.8-.5-1.1 0-1.8.6-1.8 1.4 0 .9.8 1.5 2.1 1.5.7 0 1.3-.1 1.8-.4l.8 1.4z"
      fill="#1677FF"
    />
    <text
      x="38"
      y="13.5"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="12"
      fontWeight="800"
      fill="#1677FF"
      letterSpacing="0.2"
    >
      Alipay
    </text>
  </svg>
);

const Paypal = () => (
  <svg
    viewBox="0 0 68 20"
    className="pm-svg"
    role="img"
    aria-label="PayPal"
  >
    {/* Iconic Double P Monogram */}
    <g transform="translate(1, 1)">
      {/* Dark Navy P */}
      <path
        d="M3.2 16.5h3.2l1.6-10.2h5.1c3.1 0 5.2 1.4 4.7 4.5-.4 2.8-2.6 4.7-5.5 4.7H8.8l-.8 5H3.2l1.6-10.2z"
        fill="#003087"
      />
      {/* Light Cyan P overlapping */}
      <path
        d="M7.8 12.8h3.1c2.8 0 4.8 1.3 4.3 4.2-.5 3-2.6 4.8-5.6 4.8H6.5l-.7 4.2H2.2l2.6-16.5h6.2c2.8 0 4.8 1.3 4.3 4.2-.4 2.3-1.8 3.8-3.9 4.3l-.2.1c-.6.3-1.3.4-2.1.4H8.2l-.4 2.5z"
        fill="#0079C1"
      />
    </g>

    {/* Two-Tone PayPal Wordmark */}
    <text
      x="25"
      y="14.5"
      fontFamily="'Trebuchet MS', Arial, sans-serif"
      fontSize="13"
      fontStyle="italic"
      fontWeight="900"
      fill="#003087"
    >
      Pay
    </text>
    <text
      x="47"
      y="14.5"
      fontFamily="'Trebuchet MS', Arial, sans-serif"
      fontSize="13"
      fontStyle="italic"
      fontWeight="900"
      fill="#0079C1"
    >
      Pal
    </text>
  </svg>
);

const logos = {
  visa: Visa,
  mastercard: Mastercard,
  jcb: Jcb,
  qris: Qris,
  alipay: Alipay,
  paypal: Paypal,
};

const PaymentLogo = ({ id }) => {
  const Cmp = logos[id];
  return Cmp ? <Cmp /> : null;
};

export default PaymentLogo;

