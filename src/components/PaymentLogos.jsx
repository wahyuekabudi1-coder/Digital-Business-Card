import React from "react";

// Full-color brand payment logos (SVG / styled wordmarks) to match official icons.

const Visa = () => (
  <svg
    viewBox="0 0 48 16"
    className="pm-svg"
    role="img"
    aria-label="Visa"
  >
    <text
      x="24"
      y="13"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="15"
      fontStyle="italic"
      fontWeight="700"
      letterSpacing="0.5"
      fill="#1A1F71"
    >
      VISA
    </text>
  </svg>
);

const Mastercard = () => (
  <svg
    viewBox="0 0 40 26"
    className="pm-svg"
    role="img"
    aria-label="Mastercard"
  >
    <circle cx="16" cy="13" r="9" fill="#EB001B" />
    <circle cx="24" cy="13" r="9" fill="#F79E1B" />
    <path
      d="M20 5.8a9 9 0 0 1 0 14.4 9 9 0 0 1 0-14.4z"
      fill="#FF5F00"
    />
  </svg>
);

const Jcb = () => (
  <svg
    viewBox="0 0 48 20"
    className="pm-svg"
    role="img"
    aria-label="JCB"
  >
    <defs>
      <linearGradient id="jcbB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2e77bc" />
        <stop offset="1" stopColor="#0b4ea2" />
      </linearGradient>

      <linearGradient id="jcbR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e4322b" />
        <stop offset="1" stopColor="#c4161c" />
      </linearGradient>

      <linearGradient id="jcbG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#43a047" />
        <stop offset="1" stopColor="#1f7a33" />
      </linearGradient>
    </defs>

    <rect x="1" y="2" width="14" height="16" rx="3" fill="url(#jcbB)" />
    <rect x="17" y="2" width="14" height="16" rx="3" fill="url(#jcbR)" />
    <rect x="33" y="2" width="14" height="16" rx="3" fill="url(#jcbG)" />

    <text
      x="8"
      y="14"
      textAnchor="middle"
      fontFamily="Arial"
      fontSize="10"
      fontWeight="700"
      fill="#fff"
    >
      J
    </text>

    <text
      x="24"
      y="14"
      textAnchor="middle"
      fontFamily="Arial"
      fontSize="10"
      fontWeight="700"
      fill="#fff"
    >
      C
    </text>

    <text
      x="40"
      y="14"
      textAnchor="middle"
      fontFamily="Arial"
      fontSize="10"
      fontWeight="700"
      fill="#fff"
    >
      B
    </text>
  </svg>
);

const Qris = () => (
  <svg
    viewBox="0 0 52 16"
    className="pm-svg"
    role="img"
    aria-label="QRIS"
  >
    <text
      x="26"
      y="13"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="14"
      fontWeight="800"
      letterSpacing="0.3"
      fill="#E12026"
    >
      QRIS
    </text>
  </svg>
);

const Alipay = () => (
  <svg
    viewBox="0 0 58 16"
    className="pm-svg"
    role="img"
    aria-label="Alipay"
  >
    <text
      x="29"
      y="13"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="13"
      fontWeight="800"
      fill="#1677FF"
    >
      Alipay
    </text>
  </svg>
);

const Paypal = () => (
  <svg
    viewBox="0 0 62 16"
    className="pm-svg"
    role="img"
    aria-label="PayPal"
  >
    <text
      x="0"
      y="13"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="14"
      fontStyle="italic"
      fontWeight="800"
      fill="#003087"
    >
      Pay
    </text>

    <text
      x="31"
      y="13"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="14"
      fontStyle="italic"
      fontWeight="800"
      fill="#009CDE"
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
