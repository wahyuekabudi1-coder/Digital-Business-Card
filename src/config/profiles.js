// Structured dual-executive profile configuration
// ONE NFC · ONE DIGITAL BUSINESS CARD · TWO BUSINESS IDENTITIES · TWO EXECUTIVE PROFILES
//
// Strictly isolated data per profile so contact numbers, emails, websites,
// portraits, social links, and vCards never cross-contaminate.

import wechatQrImg from "../assets/wechat-qr.js";

// Official brand logos and portrait provided directly by the user
const SMART_JOURNEY_LOGO_PATH = "/assets/aistudio/SJ_LOGO_FIX_1S_8252d339.png";
const SMART_TECH_LOGO_PATH = "/assets/aistudio/smart-tech-logo_0eff7be8.png";
const SMART_JOURNEY_PORTRAIT_PATH =
  "/assets/aistudio/Potret_Formal_Pria_dengan_Jas_Hitam_31be47a9.png";

const smartJourneyWhatsappText = encodeURIComponent(
  "Halo Pak Wahyu, saya menghubungi Anda melalui Kartu Nama Digital Smart Journey. Saya ingin bertanya mengenai layanan tour & transportasi."
);

export const EXECUTIVE_PROFILES = [
  {
    id: "smart-journey",
    indexLabel: "01",
    themeKey: "smart-journey",
    themeColor: "#0B211B",
    brand: {
      name: "Smart Journey",
      tagline: "Go Beyond.",
      legalName: "PT. SAWAH JAYA TRANS",
      logo: SMART_JOURNEY_LOGO_PATH,
      logoAlt: "Smart Journey Official Logo",
      // High-contrast light warm-ivory tile preserves the exact original emerald-green logo unmodified
      logoSurface: "ivory",
    },
    badge: "Digital Business Card",
    executive: {
      name: "Wahyu Eka Budi Tania",
      title: "Founder & CEO",
      description:
        "Smart Journey is your trusted travel companion for tours, airport transfer, taxi, and car rental in East Java & Bali.",
      portrait: SMART_JOURNEY_PORTRAIT_PATH,
      portraitAlt: "Wahyu Eka Budi Tania — Founder & CEO, Smart Journey",
      portraitFallbackInitials: "WE",
    },
    cardUrl: "https://smartjourney.id/card",
    saveContactLabel: "Save Contact",
    saveContactToast:
      "Kontak Wahyu Eka Budi Tania berhasil diunduh! Siap disimpan ke HP.",
    contactLinks: [
      {
        key: "whatsapp",
        icon: "whatsapp",
        variant: "whatsapp",
        title: "WhatsApp",
        subtitle: "+62 852-1234-7289 · Chat on WhatsApp",
        href: `https://wa.me/6285212347289?text=${smartJourneyWhatsappText}`,
      },
      {
        key: "email",
        icon: "email",
        variant: "email",
        title: "Email",
        subtitle: "info@sawahjayatrans.com",
        href: "mailto:info@sawahjayatrans.com",
      },
      {
        key: "website",
        icon: "globe",
        variant: "website",
        title: "Visit Website",
        subtitle: "www.smartjourney.id",
        href: "https://www.smartjourney.id",
      },
      {
        key: "wechat",
        icon: "wechat",
        variant: "wechat",
        title: "WeChat",
        subtitle: "ID : SJTRANS",
        href: "weixin://dl/chat?SJTRANS",
        modalType: "wechat",
        wechatId: "SJTRANS",
        wechatQr: wechatQrImg,
      },
      {
        key: "location",
        icon: "location",
        variant: "location",
        title: "Location",
        subtitle: "Jl. Puntadewa No. 192 Tumpang, Malang 65156",
        href: "https://maps.app.goo.gl/ir8sXZDv55Lbi3xf6",
      },
    ],
    socialLinks: [
      {
        key: "instagram",
        variant: "instagram",
        href: "https://instagram.com/smartjourney.id",
        label: "Instagram Smart Journey",
      },
      {
        key: "tiktok",
        variant: "tiktok",
        href: "https://www.tiktok.com/@smartjourney.id",
        label: "TikTok Smart Journey",
      },
      {
        key: "xiaohongshu",
        variant: "xiaohongshu",
        href: "https://www.xiaohongshu.com/search_result?keyword=Wahyueka",
        label: "Xiaohongshu Smart Journey",
      },
    ],
    paymentMethods: [
      { key: "visa", name: "Visa" },
      { key: "mastercard", name: "Mastercard" },
      { key: "jcb", name: "JCB" },
      { key: "qris", name: "QRIS" },
      { key: "alipay", name: "Alipay" },
      { key: "paypal", name: "PayPal" },
    ],
    footer: {
      year: "2026",
      company: "PT. SAWAH JAYA TRANS.",
      rights: "All Rights Reserved",
    },
    vcard: {
      fullName: "Wahyu Eka Budi Tania",
      lastName: "Budi Tania",
      firstName: "Wahyu",
      middleName: "Eka",
      organization: "PT. SAWAH JAYA TRANS",
      department: "Smart Journey",
      title: "Founder & CEO",
      phone: "+6285212347289",
      email: "info@sawahjayatrans.com",
      website: "https://www.smartjourney.id",
      cardUrl: "https://smartjourney.id/card",
      address: {
        street: "Jl. Puntadewa No. 192 Tumpang",
        city: "Malang",
        region: "Jawa Timur",
        postalCode: "65156",
        country: "Indonesia",
      },
      note: "Smart Journey - Tour, Airport Transfer, Taxi & Car Rental in East Java & Bali. (Digital Business Card: https://smartjourney.id/card)",
      filename: "Wahyu_Eka_Budi_Tania_Smart_Journey.vcf",
    },
  },
  {
    id: "smart-tech",
    indexLabel: "02",
    themeKey: "smart-tech",
    themeColor: "#061226",
    brand: {
      name: "Smart Tech",
      tagline: "Digital Indonesia",
      legalName: "PT. Smarttech Digital Indonesia",
      logo: SMART_TECH_LOGO_PATH,
      logoAlt: "Smart Tech Digital Indonesia Official Logo",
      // Deep navy surface ensures optimal contrast for the original silver-white Smart Tech mark
      logoSurface: "navy",
    },
    badge: "Digital Business Card",
    executive: {
      // [CONFIRM]: Official website smarttechindo.com does not publicly list an executive personal name or title.
      name: "Smart Tech Executive",
      title: "PT. Smarttech Digital Indonesia",
      description:
        "Smart Tech Digital Indonesia is a technology and digital solutions company focused on software development, mobile applications, and strategic digital marketing.",
      // [CONFIRM]: Official website smarttechindo.com does not host an executive portrait photo.
      // Assign the verified portrait asset here once provided (never use AI or stock imagery).
      portrait: null,
      portraitAlt: "Executive Profile — Smart Tech Digital Indonesia",
      portraitFallbackInitials: "ST",
    },
    cardUrl: "https://smartjourney.id/card?profile=smart-tech",
    saveContactLabel: "Save Contact",
    saveContactToast:
      "Kontak Smart Tech Digital Indonesia berhasil diunduh! Siap disimpan ke HP.",
    contactLinks: [
      {
        key: "website",
        icon: "globe",
        variant: "website",
        title: "Visit Website",
        subtitle: "www.smarttechindo.com",
        href: "https://www.smarttechindo.com",
      },
      {
        // Verified official consultation channel from https://www.smarttechindo.com/konsultasi
        // [CONFIRM]: Add dedicated WhatsApp number here once confirmed (do NOT share Smart Journey's number).
        key: "consultation",
        icon: "briefcase",
        variant: "consultation",
        title: "Project Consultation",
        subtitle: "www.smarttechindo.com/konsultasi",
        href: "https://www.smarttechindo.com/konsultasi",
      },
      {
        key: "email",
        icon: "email",
        variant: "email",
        title: "Email",
        subtitle: "halo@smarttech.id",
        href: "mailto:halo@smarttech.id",
      },
      {
        key: "location",
        icon: "location",
        variant: "location",
        title: "Location",
        subtitle: "Malang, East Java, Indonesia",
        href: "https://www.google.com/maps/search/?api=1&query=Malang,+East+Java,+Indonesia",
      },
    ],
    // [CONFIRM]: Official website smarttechindo.com does not publicly list social media URLs.
    socialLinks: [],
    paymentMethods: [
      { key: "visa", name: "Visa" },
      { key: "mastercard", name: "Mastercard" },
      { key: "qris", name: "QRIS" },
      { key: "paypal", name: "PayPal" },
    ],
    footer: {
      year: "2026",
      company: "PT. Smarttech Digital Indonesia.",
      rights: "All Rights Reserved",
    },
    vcard: {
      // [CONFIRM]: Update personal executive name, title, and phone once confirmed.
      fullName: "Smart Tech Digital Indonesia",
      lastName: "",
      firstName: "Smart Tech Digital Indonesia",
      middleName: "",
      organization: "PT. Smarttech Digital Indonesia",
      department: "Smart Tech Digital Indonesia",
      title: "Executive Contact",
      phone: "",
      email: "halo@smarttech.id",
      website: "https://www.smarttechindo.com",
      cardUrl: "https://smartjourney.id/card?profile=smart-tech",
      address: {
        street: "",
        city: "Malang",
        region: "East Java",
        postalCode: "",
        country: "Indonesia",
      },
      note: "Smart Tech Digital Indonesia - Software Development, Mobile Applications & Strategic Digital Marketing. (Digital Business Card: https://smartjourney.id/card?profile=smart-tech)",
      filename: "Smart_Tech_Digital_Indonesia.vcf",
    },
  },
];

export const DEFAULT_PROFILE_INDEX = 0;

export function getProfileIndexById(profileId) {
  if (!profileId) return DEFAULT_PROFILE_INDEX;
  const idx = EXECUTIVE_PROFILES.findIndex(
    (item) => item.id === profileId.toLowerCase()
  );
  return idx >= 0 ? idx : DEFAULT_PROFILE_INDEX;
}
