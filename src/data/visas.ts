import type { WhatsAppLine } from "@/config/site";

/** Facts below come from the client spec — do not edit prices/times/documents without client confirmation. */
export type Visa = {
  slug: string;
  name: string;
  /** Country name as used in sentences ("a Malaysia visa"). */
  label: string;
  flag: string;
  region: string;
  trending: boolean;
  price?: string;
  processing?: string;
  documents?: string[];
  documentsNote?: string;
  benefits?: string[];
  whatsapp: WhatsAppLine;
  message: string;
  cta: string;
  image?: string;
  alt?: string;
};

const passportDocs = [
  "Passport copy",
  "Passport front and back details/copies",
  "Passport pages 1 and 2",
];

const inquiryMessage = (article: "a" | "an", country: string) =>
  `Hello GG Travels & Tours, I am interested in applying for ${article} ${country} visa. Please share the requirements and next steps.`;

export const visas: Visa[] = [
  {
    slug: "malaysia",
    name: "Malaysia",
    label: "Malaysia",
    flag: "🇲🇾",
    region: "Southeast Asia",
    trending: true,
    price: "PKR 20,000",
    processing: "Same day to 24–36 hours",
    documents: passportDocs,
    whatsapp: "general",
    message:
      "Hello GG Travels & Tours, I am interested in applying for a Malaysia visa. Please share the visa requirements and next steps.",
    cta: "Apply for Malaysia Visa",
    image: "/images/malaysia.webp",
    alt: "Petronas Twin Towers lit up at night in Kuala Lumpur, Malaysia",
  },
  {
    slug: "thailand",
    name: "Thailand",
    label: "Thailand",
    flag: "🇹🇭",
    region: "Southeast Asia",
    trending: true,
    price: "PKR 20,000",
    processing: "7 working days",
    documents: [...passportDocs, "Three months bank statement"],
    whatsapp: "general",
    message:
      "Hello GG Travels & Tours, I am interested in applying for a Thailand visa. Please share the application details and next steps.",
    cta: "Apply for Thailand Visa",
    image: "/images/thailand.webp",
    alt: "Thai temple silhouetted against a golden sunset over the river in Bangkok, Thailand",
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    label: "Indonesia",
    flag: "🇮🇩",
    region: "Southeast Asia",
    trending: true,
    price: "PKR 28,000",
    processing: "10–14 working days",
    documents: [...passportDocs, "Three months bank statement"],
    whatsapp: "general",
    message:
      "Hello GG Travels & Tours, I am interested in applying for an Indonesia visa. Please share the requirements and application process.",
    cta: "Apply for Indonesia Visa",
    image: "/images/bali.webp",
    alt: "Kelingking Beach cliffs and turquoise sea on Nusa Penida, Bali, Indonesia",
  },
  {
    slug: "azerbaijan",
    name: "Azerbaijan / Baku",
    label: "Azerbaijan",
    flag: "🇦🇿",
    region: "Caucasus",
    trending: true,
    price: "PKR 15,000",
    processing: "7 working days",
    documentsNote: "Contact us for the required document list.",
    whatsapp: "general",
    message:
      "Hello GG Travels & Tours, I am interested in applying for an Azerbaijan visa. Please share the required documents and application details.",
    cta: "Apply for Azerbaijan Visa",
    image: "/images/azerbaijan.webp",
    alt: "Baku Flame Towers glowing at dusk above the city, Azerbaijan",
  },
  { slug: "philippines", name: "Philippines", label: "Philippines", flag: "🇵🇭", region: "Southeast Asia", trending: false, whatsapp: "general", message: inquiryMessage("a", "Philippines"), cta: "Inquire on WhatsApp" },
  { slug: "vietnam", name: "Vietnam", label: "Vietnam", flag: "🇻🇳", region: "Southeast Asia", trending: false, whatsapp: "general", message: inquiryMessage("a", "Vietnam"), cta: "Inquire on WhatsApp" },
  { slug: "uzbekistan", name: "Uzbekistan", label: "Uzbekistan", flag: "🇺🇿", region: "Central Asia", trending: false, whatsapp: "general", message: inquiryMessage("an", "Uzbekistan"), cta: "Inquire on WhatsApp", image: "/images/uzbekistan.webp", alt: "Sher-Dor Madrasah on the Registan, Samarkand, Uzbekistan" },
  { slug: "georgia", name: "Georgia", label: "Georgia", flag: "🇬🇪", region: "Caucasus", trending: false, whatsapp: "general", message: inquiryMessage("a", "Georgia"), cta: "Inquire on WhatsApp" },
  { slug: "turkey", name: "Turkey", label: "Turkey", flag: "🇹🇷", region: "Europe / Asia", trending: false, whatsapp: "general", message: inquiryMessage("a", "Turkey"), cta: "Inquire on WhatsApp", image: "/images/turkey.webp", alt: "Istanbul mosque domes with hot air balloons at golden hour, Turkey" },
  {
    slug: "uk",
    name: "United Kingdom",
    label: "UK",
    flag: "🇬🇧",
    region: "Europe",
    trending: false,
    benefits: ["Paperwork handling", "Free consultation"],
    whatsapp: "premium",
    message: inquiryMessage("a", "UK"),
    cta: "Inquire on WhatsApp",
  },
  {
    slug: "usa",
    name: "United States",
    label: "USA",
    flag: "🇺🇸",
    region: "North America",
    trending: false,
    benefits: ["Paperwork handling", "Free consultation", "Free interview training"],
    whatsapp: "premium",
    message: inquiryMessage("a", "USA"),
    cta: "Inquire on WhatsApp",
  },
  {
    slug: "schengen",
    name: "Schengen",
    label: "Schengen",
    flag: "🇪🇺",
    region: "Europe",
    trending: false,
    benefits: ["Paperwork handling", "Free consultation"],
    whatsapp: "premium",
    message: inquiryMessage("a", "Schengen"),
    cta: "Inquire on WhatsApp",
  },
];

export const trendingVisas = visas.filter((v) => v.trending);
export const visaHref = (slug: string) => `/visa-services/${slug}/`;
export const getVisa = (slug: string) => visas.find((v) => v.slug === slug);
export const otherVisas = visas.filter((v) => !v.trending);

export const visaDisclaimer =
  "Visa decisions are made solely by the relevant embassy or consulate. We provide guidance and paperwork support; approval is not guaranteed.";

export const serviceOptions = [
  "Malaysia Visa",
  "Thailand Visa",
  "Indonesia Visa",
  "Azerbaijan Visa",
  "Philippines Visa",
  "Vietnam Visa",
  "Uzbekistan Visa",
  "Georgia Visa",
  "Turkey Visa",
  "UK Visa",
  "USA Visa",
  "Schengen Visa",
  "General Travel Inquiry",
  "Other",
] as const;

export const visaSteps = [
  { title: "Share your passport", body: "Send your passport copy and details on WhatsApp or through our inquiry form." },
  { title: "We prepare your file", body: "Our team checks requirements and handles the paperwork for your destination." },
  { title: "Submission", body: "We submit your application and keep you updated at every stage." },
  { title: "Get ready to fly", body: "Receive your decision and let us help with flights, hotels and tours." },
] as const;
