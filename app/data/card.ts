/**
 * Public rows of the contact card: social profiles anyone can find anyway.
 * Private rows (extra emails, Zalo, WhatsApp, bank accounts, birthday) are NOT here:
 * they come from the CARD_DATA environment variable (see lib/private-card.ts).
 */
import { profile } from "./profile";

export type SocialIcon = "github" | "linkedin" | "facebook" | "instagram" | "threads" | "tiktok" | "telegram";

export type SocialLink = {
  name: string;
  value: string;
  href: string;
  icon: SocialIcon;
  /** Brand color for the icon on the light chip. */
  color?: string;
  /** X-SOCIALPROFILE type in the vCard. */
  vcardProfile?: string;
};

// Contact links supplied by the owner. Unconfigured social profiles remain placeholders.
export const socialLinks: SocialLink[] = [
  { name: "Facebook", value: "thanhdatpham.uit", href: profile.facebook, icon: "facebook", color: "#0866ff", vcardProfile: "facebook" },
  ...(profile.github ? [{ name: "GitHub", value: profile.github.replace("https://github.com/", ""), href: profile.github, icon: "github" as const, vcardProfile: "github" }] : []),
  ...(profile.linkedin ? [{ name: "LinkedIn", value: "Raymond Pham", href: profile.linkedin, icon: "linkedin" as const, color: "#0a66c2", vcardProfile: "linkedin" }] : []),
];
