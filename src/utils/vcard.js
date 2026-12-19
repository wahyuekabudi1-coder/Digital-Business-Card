/**
 * Utility to generate and download a profile-specific vCard 3.0 (.vcf)
 * Strictly uses only the active executive profile's data so contact details never mix.
 */

function escapeVCardValue(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function buildVCard(activeProfile) {
  const v = activeProfile?.vcard || {};
  const fullName = v.fullName || activeProfile?.executive?.name || "Executive Contact";
  const lastName = v.lastName || "";
  const firstName = v.firstName || fullName;
  const middleName = v.middleName || "";
  const organization = v.organization || activeProfile?.brand?.legalName || "";
  const department = v.department || activeProfile?.brand?.name || "";
  const title = v.title || activeProfile?.executive?.title || "";
  const phone = v.phone || "";
  const email = v.email || "";
  const website = v.website || "";
  const cardUrl = v.cardUrl || activeProfile?.cardUrl || "";
  const addr = v.address || {};
  const note = v.note || "";

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCardValue(fullName)}`,
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};${escapeVCardValue(middleName)};;`,
  ];

  if (organization || department) {
    lines.push(
      `ORG:${escapeVCardValue(organization)}${department ? `;${escapeVCardValue(department)}` : ""}`
    );
  }
  if (title) {
    lines.push(`TITLE:${escapeVCardValue(title)}`);
  }
  if (phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${phone}`);
  }
  if (email) {
    lines.push(`EMAIL;TYPE=WORK,INTERNET:${email}`);
  }
  if (website) {
    lines.push(`URL;TYPE=WORK:${website}`);
  }
  if (cardUrl) {
    lines.push(`URL;TYPE=DIGITAL_CARD:${cardUrl}`);
  }
  if (addr.street || addr.city || addr.region || addr.postalCode || addr.country) {
    lines.push(
      `ADR;TYPE=WORK:;;${escapeVCardValue(addr.street || "")};${escapeVCardValue(addr.city || "")};${escapeVCardValue(addr.region || "")};${escapeVCardValue(addr.postalCode || "")};${escapeVCardValue(addr.country || "")}`
    );
  }
  if (note) {
    lines.push(`NOTE:${escapeVCardValue(note)}`);
  }

  lines.push("END:VCARD");
  return lines.join("\r\n");
}

export function downloadVCard(activeProfile) {
  const vcard = buildVCard(activeProfile);
  const safeFallbackName = (
    activeProfile?.executive?.name ||
    activeProfile?.brand?.name ||
    "Executive_Contact"
  )
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

  const filename =
    activeProfile?.vcard?.filename || `${safeFallbackName}.vcf`;

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
