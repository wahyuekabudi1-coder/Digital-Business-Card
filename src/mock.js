// Static configuration for the Smart Journey digital business card.
// All links and contact details are configurable here.

export const profile = {
  name: "Wahyu Eka Budi Tania",
  title: "Founder & CEO",
  badge: "DIGITAL BUSINESS CARD",
  phone: "+62 852-1234-7289",
  rawPhone: "+6285212347289",
  email: "info@sawahjayatrans.com",
  company: "PT. SAWAH JAYA TRANS",
  brand: "Smart Journey",
  website: "https://www.smartjourney.id",
  cardUrl: "https://smartjourney.id/card",
  description:
    "Smart Journey is your trusted travel companion for tours, airport transfer, taxi, and car rental in East Java & Bali.",
};

const whatsappText = encodeURIComponent(
  "Halo Pak Wahyu, saya menghubungi Anda melalui Kartu Nama Digital Smart Journey. Saya ingin bertanya mengenai layanan tour & transportasi."
);

export const contactLinks = [
  {
    key: "website",
    icon: "globe",
    variant: "gold",
    title: "Visit Website",
    subtitle: "www.smartjourney.id",
    href: "https://www.smartjourney.id",
  },
  {
    key: "whatsapp",
    icon: "whatsapp",
    variant: "whatsapp",
    title: "WhatsApp",
    subtitle: "Chat with me on WhatsApp",
    href: `https://wa.me/6285212347289?text=${whatsappText}`,
  },
  {
    key: "wechat",
    icon: "wechat",
    variant: "wechat",
    title: "WeChat",
    subtitle: "ID : SJTRANS",
    href: "weixin://dl/chat?SJTRANS",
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
    key: "location",
    icon: "location",
    variant: "location",
    title: "Location",
    subtitle: "Jl. Puntadewa No. 192 Tumpang\nMalang 65156",
    href: "https://maps.app.goo.gl/ir8sXZDv55Lbi3xf6",
  },
];

export const socialLinks = [
  {
    key: "instagram",
    variant: "instagram",
    href: "https://instagram.com/smartjourney.id",
    label: "Instagram",
  },
  {
    key: "tiktok",
    variant: "tiktok",
    href: "https://www.tiktok.com/@smartjourney.id",
    label: "TikTok",
  },
  {
    key: "xiaohongshu",
    variant: "xiaohongshu",
    href: "https://www.xiaohongshu.com/search_result?keyword=Wahyueka",
    label: "Xiaohongshu",
  },
];

export const paymentMethods = [
  { key: "visa", name: "Visa" },
  { key: "mastercard", name: "Mastercard" },
  { key: "jcb", name: "JCB" },
  { key: "qris", name: "QRIS" },
  { key: "alipay", name: "Alipay" },
  { key: "paypal", name: "PayPal" },
];

export const footer = {
  year: "2026",
  company: "PT. SAWAH JAYA TRANS.",
  rights: "All Rights Reserved",
};

