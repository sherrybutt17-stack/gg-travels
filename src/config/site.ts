/**
 * Single source of truth for business details.
 * Anything marked TODO was not supplied by the client yet — do not invent values.
 */

export type WhatsAppLine = "general" | "premium";

export const phones = {
  /** General line — destinations, most visas and general inquiries. */
  general: { display: "0335 0560505", local: "03350560505", intl: "923350560505", tel: "+923350560505" },
  /** UK, USA and Schengen visa line. */
  premium: { display: "0322 9922640", local: "03229922640", intl: "923229922640", tel: "+923229922640" },
} as const;

export const site = {
  name: "GG Travels & Tours",
  shortName: "GG Travels",
  tagline: "Explore More. Travel Better.",
  url: "https://ggtravelsandtours.com",
  email: "ggtravelsandtourspk@gmail.com",
  instagram: "https://www.instagram.com/ggtravelsandtours.pk/",
  facebook: "https://www.facebook.com/ggtravelsandtours.pk",
  // TODO(client): supply the business address. Shown as a placeholder until then.
  address: null as string | null,
  addressPlaceholder: "Business address coming soon",
  country: "Pakistan",
} as const;

export const socialsReady = {
  instagram: !site.instagram.startsWith("#"),
  facebook: !site.facebook.startsWith("#"),
};

/** Build a WhatsApp click-to-chat link with a pre-filled, URL-encoded message. */
export function whatsapp(line: WhatsAppLine, message: string): string {
  return `https://wa.me/${phones[line].intl}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppMessage =
  "Hello GG Travels & Tours, I would like to know more about your travel and visa services.";

export const nav = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations/" },
  { label: "Visa Services", href: "/visa-services/" },
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
] as const;

export const stats = [
  { value: 10000, suffix: "+", label: "Happy Travelers" },
  { value: 50, suffix: "+", label: "Destinations" },
  { value: 95, suffix: "%", label: "Visa Success Guidance" },
  { value: 24, suffix: "/7", label: "Customer Support" },
] as const;
