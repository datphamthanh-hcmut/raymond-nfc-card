import "server-only";
import contactDetails from "@/app/data/contact-details.json";

/** Contact details intentionally included in this repository by the owner. */

export type PrivateEmail = {
  label: string;
  address: string;
  /** Chip logo: a file in /public/assets/logos (without extension) or "gmail". */
  logo: "hcmut" | "gmail";
  /** vCard TYPE parameter, e.g. "INTERNET,WORK,PREF". */
  vcardType: string;
};

export type PaymentAccount = {
  key: "tcb" | "vcb" | "momo";
  qrImage?: string;
  name: string;
  holder: string;
  number: string;
  bank: string;
  bankLabel: string;
  /** Raw VietQR text encoded in the bank app's QR code. */
  qrPayload: string;
};

export type PrivateCard = {
  /** YYYY-MM-DD */
  birthday: string;
  zalo: { url: string; qrPayload: string };
  whatsapp: string;
  emails: PrivateEmail[];
  payments: PaymentAccount[];
};

export const CARD_PATH = "/card";

/** Retained for compatibility with existing routes; no environment setup is required. */
export function hasPrivateCard(): boolean { return true; }

export function getPrivateCard(): PrivateCard {
  return contactDetails as PrivateCard;
}

/** YYYY-MM-DD → DD/MM/YYYY */
export function displayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

export function cardPath(file = ""): string {
  return file ? `${CARD_PATH}/${file}` : CARD_PATH;
}
