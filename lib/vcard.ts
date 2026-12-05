import "server-only";
import { profile } from "@/app/data/profile";
import { socialLinks } from "@/app/data/card";
import type { PrivateCard } from "./private-card";

/** vCard 3.0 for "Save contact". Built at build time from public profile data + CARD_DATA. */
export function buildVCard(card: PrivateCard): string {
  const [family, given] = ["Pham", "Raymond"];
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${family};${given};;;`,
    `FN:Raymond Pham`,
    `NICKNAME:${profile.nickname}`,
    `NOTE:Vietnamese name: ${profile.name}`,
    ...(card.birthday ? [`BDAY:${card.birthday}`] : []),
    `ORG:${profile.company}`,
    `TITLE:${profile.title}`,
    ...(profile.phoneHref ? [`TEL;TYPE=CELL,VOICE:${profile.phoneHref.replace("tel:", "")}`] : []),
  ];

  // Additional contact addresses, followed by the configured public email.
  const [primary, ...others] = card.emails;
  if (primary) lines.push(`EMAIL;TYPE=${primary.vcardType}:${primary.address}`);
  if (profile.email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${profile.email}`);

  let item = 0;
  for (const email of others) {
    if (email.vcardType === "INTERNET") {
      item += 1;
      lines.push(`item${item}.EMAIL;TYPE=INTERNET:${email.address}`, `item${item}.X-ABLabel:${email.label}`);
    } else {
      lines.push(`EMAIL;TYPE=${email.vcardType}:${email.address}`);
    }
  }

  const links: [string, string][] = [
    ["Portfolio", profile.portfolio],
    ...(card.zalo.url ? [["Zalo", card.zalo.url] as [string,string]] : []),
    ...(card.whatsapp ? [["WhatsApp", card.whatsapp] as [string,string]] : []),
    ...socialLinks.map((s) => [s.name, s.href] as [string, string]),
  ];
  for (const [label, url] of links) {
    item += 1;
    lines.push(`item${item}.URL:${url}`, `item${item}.X-ABLabel:${label}`);
  }
  for (const s of socialLinks.filter((s) => s.vcardProfile)) {
    lines.push(`X-SOCIALPROFILE;TYPE=${s.vcardProfile}:${s.href}`);
  }
  if (card.payments.length) lines.push(`NOTE:${card.payments.map((p) => `${p.name} ${p.number}`).join(" / ")} - ${card.payments[0]?.holder ?? ""}`);

  lines.push("END:VCARD");
  // vCard requires CRLF line endings.
  return `${lines.join("\r\n")}\r\n`;
}
