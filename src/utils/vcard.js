/**
 * Utility to generate and download vCard 3.0 (.vcf)
 */
export function downloadVCard(profile) {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name || "Wahyu Eka Budi Tania"}`,
    `N:Budi Tania;Wahyu;Eka;;`,
    `ORG:${profile.company || "PT. SAWAH JAYA TRANS"};${profile.brand || "Smart Journey"}`,
    `TITLE:${profile.title || "Founder & CEO"}`,
    `TEL;TYPE=CELL,VOICE:${profile.rawPhone || "+6285212347289"}`,
    `EMAIL;TYPE=WORK,INTERNET:${profile.email || "info@sawahjayatrans.com"}`,
    `URL;TYPE=WORK:${profile.website || "https://www.smartjourney.id"}`,
    `URL;TYPE=DIGITAL_CARD:${profile.cardUrl || "https://smartjourney.id/card"}`,
    "ADR;TYPE=WORK:;;Jl. Puntadewa No. 192 Tumpang;Malang;Jawa Timur;65156;Indonesia",
    `NOTE:Smart Journey - Tour, Airport Transfer, Taxi & Car Rental in East Java & Bali. (Digital Business Card: ${profile.cardUrl || "https://smartjourney.id/card"})`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "Wahyu_Eka_Budi_Tania_Smart_Journey.vcf");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
