// Backwards-compatible exports mapped to Profile 01 (Smart Journey)
// Primary dual-profile configuration lives in src/config/profiles.js

import { EXECUTIVE_PROFILES } from "./config/profiles.js";

const primary = EXECUTIVE_PROFILES[0];

export const profile = {
  name: primary.executive.name,
  title: primary.executive.title,
  badge: primary.badge,
  phone: "+62 852-1234-7289",
  rawPhone: primary.vcard.phone,
  email: primary.vcard.email,
  company: primary.brand.legalName,
  brand: primary.brand.name,
  website: primary.vcard.website,
  cardUrl: primary.cardUrl,
  description: primary.executive.description,
};

export const contactLinks = primary.contactLinks;
export const socialLinks = primary.socialLinks;
export const paymentMethods = primary.paymentMethods;
export const footer = primary.footer;
export { EXECUTIVE_PROFILES };
