/** Content carried over from the live ggtravels.tours homepage (religious-tour and tour-package content removed per client request). */

export type Destination = {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  bestTime: string;
  image: string;
  alt: string;
};

export const destinations: Destination[] = [
  { slug: "thailand", name: "Thailand", region: "Southeast Asia", blurb: "Temples, beaches and street food", bestTime: "Aug – April", image: "/images/thailand.webp", alt: "Thai temple at sunset beside the Chao Phraya river, Bangkok" },
  { slug: "malaysia", name: "Malaysia", region: "Southeast Asia", blurb: "Twin Towers, islands and street food", bestTime: "Aug – April", image: "/images/malaysia.webp", alt: "Petronas Twin Towers illuminated at night, Kuala Lumpur" },
  { slug: "singapore", name: "Singapore", region: "Southeast Asia", blurb: "Futuristic skyline and family fun", bestTime: "Feb – April", image: "/images/singapore.webp", alt: "Marina Bay Sands and the Singapore skyline at dusk" },
  { slug: "bali", name: "Bali", region: "Southeast Asia", blurb: "Lush blue waters and rice terraces", bestTime: "April – Oct", image: "/images/bali.webp", alt: "Kelingking Beach cliff above turquoise water, Bali" },
  { slug: "turkey", name: "Turkey", region: "Asia / Europe", blurb: "Ottoman wonders meet modern cities", bestTime: "April – June, Sep – Oct", image: "/images/turkey.webp", alt: "Istanbul mosque domes with hot air balloons at golden hour, Turkey" },
  { slug: "dubai", name: "Dubai", region: "Middle East", blurb: "Luxury skyline and beaches", bestTime: "Nov – Mar", image: "/images/dubai.webp", alt: "Burj Khalifa and Dubai skyline lit up at dusk" },
  { slug: "azerbaijan", name: "Azerbaijan", region: "Central Asia", blurb: "Flame Towers, Old City and mountains", bestTime: "Feb – April", image: "/images/azerbaijan.webp", alt: "Baku Flame Towers glowing over the city at dusk, Azerbaijan" },
  { slug: "uzbekistan", name: "Uzbekistan", region: "Central Asia", blurb: "Rich Silk Road history and turquoise domes", bestTime: "April – June", image: "/images/uzbekistan.webp", alt: "Sher-Dor Madrasah on the Registan, Samarkand, Uzbekistan" },
];

export const testimonials = [
  { quote: "Every detail was taken care of. The pool villa was a dream and our guide in Ubud felt like family.", name: "Ayesha Khan", trip: "Bali Honeymoon" },
  { quote: "From visa to hot air balloon — flawless. My kids still talk about Cappadocia every day.", name: "Bilal Ahmed", trip: "Turkey Family Tour" },
  { quote: "I had been refused once before. GG Travels rebuilt my file and I got my visa in 11 days.", name: "Hira Siddiqui", trip: "Schengen Visa" },
] as const;

export const faqs = [
  { q: "Do you arrange visas for our group?", a: "Yes — we handle Schengen, UK, USA, Canada, Australia and most other consulates from Pakistan." },
  { q: "What is your refund policy?", a: "Cancellation charges depend on the airline and hotel terms. Full policy is shared at the time of booking." },
  { q: "Can you customise itineraries?", a: "Absolutely. 80% of our bookings are tailor-made — share your dates, budget and preferences." },
] as const;

export const hero = {
  eyebrow: "Pakistan's trusted travel boutique",
  titleA: "Explore More.",
  titleB: "Travel Better.",
  body: "From Bangkok beaches to Cappadocia skies — tailor-made trips and worldwide visa consulting from Pakistan's most trusted travel boutique.",
} as const;

export const destinationsIntro =
  "Whether you're chasing the iconic skylines of Kuala Lumpur and Singapore, the Silk Road domes of Samarkand or the breathtaking beaches of Bali and Phuket, our handpicked destinations offer the perfect blend of adventure, culture and relaxation.";
