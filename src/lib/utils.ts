import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a phone number for tel: links by stripping non-numeric characters (keeps leading +). */
export function toTelHref(phone: string) {
  return "tel:" + phone.replace(/[^\d+]/g, "");
}

/** Formats an email for mailto: links. */
export function toMailHref(email: string) {
  return "mailto:" + email;
}
