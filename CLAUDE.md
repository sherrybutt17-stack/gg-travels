# GG Travels & Tours website — project guide

@AGENTS.md

## Working rules
- Never print or commit secrets (`.env.local` holds `NEXT_PUBLIC_WEB3FORMS_KEY`; report only set/missing).
- Content facts (prices, times, documents, numbers) come only from the client spec below; never invent missing ones — use TODO placeholders in `src/config/site.ts`.
- Phase status: **Phase 2 built + full QA passed (2026-11-30)** — client chose Variant A ("Classic Elevated"), then asked for a RepStack-style boxed look: every section is an inset rounded `.panel`, heroes are exactly one screen (`.hero-screen`), destination + "more visa" tiles are squares. Tour Packages removed at client request. All pages + 12 visa detail pages live locally. Live on GitHub Pages (repo sherrybutt17-stack/gg-travels, 2026-12-01); domain is **ggtravelsandtours.com** (Hostinger DNS), security hardening done (CSP via scripts/add-csp.mjs — update it when adding any third-party resource). Pending: Web3Forms key, Instagram/Facebook URLs, address, DNS switch at Hostinger, Enforce HTTPS.

---

## Plan: GG Travels & Tours — coded website rebuild

### Context
ggtravels.tours is currently a single page built in GoHighLevel's site builder (LeadConnector). Its nav links all point to `#new-menu-item`, and every other path returns 404. The project folder is empty. The user wants:
- the site rebuilt in code and hosted on **GitHub Pages**;
- the spec applied: remove all Umrah/Hajj content, add 12 visa destinations with 4 trending, WhatsApp routing, a Contact page, nav, footer and SEO;
- a coded contact form that emails **ggtravelsandtourspk@gmail.com** instead of a GHL form;
- Framer Motion animations and transitions;
- polish informed by top travel sites.

**Decisions made**
- Keep the brand and upgrade the polish.
- UK, USA and Schengen go to the WhatsApp number 0322-9922640. Everything else goes to 0335-0560505.
- Destinations, Tour Packages and About get their own pages.
- Instagram, Facebook and the business address are placeholders for now.

**Design captured from the live site** (scratchpad copy: `/private/tmp/claude-501/-Users-shaheerbutt-Documents-GG-Travels-website/7a2c4cf1-51b4-4878-b497-3c1c5a6f794e/scratchpad/site/home.html`)
- Navy `#02264A` / `#032844` / `#062D4B`.
- Gradients: `#062D4B → #3BAAE6` and `#032844 → #3BAAE6`.
- Gold accent `#FFC271`, slate `#4C5666`, light background `#F2F6F7`, link blue `#188BF6` / `#155EEF`.
- Fonts: Playfair Display for headings, Inter for body text.
- Logo: round "GG Travel & Tours" badge. Hero: collage of world landmarks.
- Homepage section order: header → hero + stats (10,000+ / 50+ / 95% / 24/7) → Popular Destinations (8 cards) → Featured Tour Packages (3) → **Sacred Journey banner + 3 Umrah packages (remove)** → Visa Services → Testimonials (4, one of them Umrah) → FAQ + Quick Trip Enquiry form → Free Consultation CTA.
- There is no footer.

### Phase 1 — three homepage variations to choose from (do this first, then stop for the user's pick)
Scaffold the Next.js project below, the shared data files, and the brand tokens. Then build three full homepages as `/preview/a`, `/preview/b` and `/preview/c`, each marked `noindex`.
- All three use the same brand (logo, palette, Playfair + Inter) and the same cleaned content: Umrah removed, 4 trending visa cards included.
- All three are fully responsive and animated with Framer Motion.
- They differ in layout and personality, drawing on patterns from the research (DesignRush/Colorlib/MediaBoom roundups: Black Tomato, Equinox Explore, Memorable, Wilderness Travel, Maistra):
  - **A — "Classic Elevated":**
    - Keeps today's section order and look.
    - Full-bleed landmark-collage hero with the navy→sky gradient, plus a glass stats bar.
    - Then the destination grid, packages, trending visas, visa steps, testimonials, FAQ + form, and the CTA band.
    - The safest option, closest to the current site.
  - **B — "Immersive Storytelling" (Black Tomato / Equinox style):**
    - Full-screen parallax hero with an oversized Playfair headline.
    - Scroll-driven sections: destinations as a horizontal drag carousel of tall image cards, and packages as alternating image/text story rows.
    - Testimonial quote slider, and a dark navy "Plan my trip" finale.
    - More premium and editorial.
  - **C — "Visa-First Conversion Hub" (booking-site style):**
    - Split hero with a "Where do you want to go?" destination picker. Choosing a country instantly shows its price, processing time and an Apply on WhatsApp button.
    - Trending visa cards above the fold, a trust strip (10,000+ / 95% / 24/7), and the 4-step process.
    - Then destinations, packages, testimonials, and FAQ + form.
    - Optimised for leads.
- **Premium quality bar** (the user wants it to look like a "billion-dollar website"), applied to all three:
  - **Imagery** is the biggest lever. The current GHL photos are small (max about 1200px), so each destination and package gets a curated, high-resolution photo from Unsplash (free commercial licence, self-hosted, credited in the README). Photos are served as AVIF/WebP with blur-up placeholders. The existing logo and hero collage stay.
  - **Typography:** a strict type scale, oversized Playfair display headlines with tight tracking, Inter body text at 16–18px, generous whitespace on an 8px spacing grid, and restrained use of the gold accent.
  - **Motion with taste:**
    - Lenis smooth scroll.
    - Split-word headline reveals.
    - Scroll-linked parallax, and image-mask reveals on cards.
    - Magnetic primary buttons, animated underline nav links, a page-transition curtain.
    - Spring physics. Nothing gimmicky: no custom cursor, no autoplaying sound.
  - **Detail:** consistent 20–24px radii, layered soft shadows, glass header, subtle film grain on dark sections, hand-tuned hover states, focus rings that look good.
  - **Performance budget:** Lighthouse 90+ on mobile for Performance, Accessibility, Best Practices and SEO. Fonts self-hosted via `next/font`. Animations use transform/opacity only. All motion is disabled under reduced-motion settings.
- **How the user reviews them:**
  - Run `npm run dev` and share `localhost` links to the three previews.
  - Also take desktop and mobile screenshots of each for side-by-side comparison.
- **After the user picks** (they can mix sections across variants), the chosen design becomes `/`, the preview routes are deleted, and Phase 2 builds the remaining pages in that style.

### Phase 2 — full site in the chosen style (everything below)

### Stack
- **Next.js (App Router) + TypeScript**, static export (`output: 'export'`, `images.unoptimized: true`).
- **Tailwind CSS**, with the brand tokens above defined as theme variables.
- **`motion`** (Framer Motion, imported from `motion/react`).
- **lucide-react** for icons, plus inline SVG for the WhatsApp, Instagram and Facebook brand marks.
- All dependency versions are pinned from the current stable releases at install time.
- No bulk cloning of GitHub repos. Instead, the installed skills guide the work and checks: `magic-ui`/`react-bits` for animation patterns, `schema`, `seo-audit`, `ai-seo`/`seo-geo` for SEO and AEO/GEO, `cro` for the contact page, `copywriting` for replacement copy.
- **Deploy:** a GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and publishes `out/` to GitHub Pages. `public/CNAME` is set to `ggtravelsandtours.com`. Pointing DNS from GHL to GitHub is the user's step; it will be documented in the README.

### Contact form → Gmail (no backend on GitHub Pages)
- The form POSTs JSON to **Web3Forms** (`https://api.web3forms.com/submit`), which emails ggtravelsandtourspk@gmail.com.
- **User step:** enter that Gmail address at web3forms.com to receive an access key.
- The key is read from `NEXT_PUBLIC_WEB3FORMS_KEY`:
  - locally in `.env.local` (gitignored, `chmod 600`, never printed);
  - in CI as a GitHub Actions secret.
- Web3Forms keys are designed to be public and can only send to the registered address. Even so, the key is never committed and never echoed.
- **Fields:**
  - Full Name
  - Phone Number
  - Email Address
  - Country / Visa Destination
  - Service Interested In (the 15 options from the spec)
  - Number of Travelers
  - Travel Date (optional)
  - Message / Additional Details
- **Spam protection:** a hidden `botcheck` honeypot.
- **Submit button:** "Submit Inquiry". It disables and shows a spinner while sending.
- **Success:** the exact spec message is shown **only** when the API returns `success: true`.
- **Failure:** an error state with WhatsApp fallback buttons.
- **No key configured:** the form shows a "form not configured" notice and never fakes success.
- One `InquiryForm` component has a `variant="full" | "compact"` prop. The compact variant replaces the homepage "Quick Trip Enquiry" GHL form and uses the same backend.

### Project structure (key files)
- `src/config/site.ts`
  - Name, email, both phone numbers.
  - The `whatsapp(numberKey, message)` helper. It builds `https://wa.me/92XXXXXXXXXX?text=${encodeURIComponent(msg)}` by dropping the leading 0 and prefixing 92.
  - Nav items.
  - Social URLs and address as clearly marked `TODO` placeholders.
- `src/data/visas.ts`: the single source for all 12 destinations. Each entry has:
  - `slug`, `name`, `trending`, `price?`, `processing?`, `documents?`, `benefits?`, `whatsapp: 'general' | 'premium'`, `message`, `cta`, `image`, `alt`.
  - **Trending, listed first in this order:**
    - **Malaysia:** PKR 20,000; same day to 24–36 hours; passport copy, front/back copies, pages 1 & 2.
    - **Thailand:** PKR 20,000; 7 working days; same documents plus 3-month bank statement.
    - **Indonesia:** PKR 28,000; 10–14 working days; same documents as Thailand.
    - **Azerbaijan/Baku:** PKR 15,000; 7 working days; "Contact us for the document list".
    - Each uses the exact pre-filled message from the spec. Buttons read "Apply for Malaysia Visa" and so on (the spec's doubled "Visa Visa" typo is fixed).
  - **Inquiry-only:** Philippines, Vietnam, Uzbekistan, Georgia, Turkey (general number), and UK, USA, Schengen (0322 number).
    - None of them shows a price, processing time or document list.
    - Each gets a destination-specific message: "Hello GG Travels & Tours, I am interested in applying for a {X} visa. Please share the requirements and next steps."
    - UK, USA and Schengen list Paperwork handling and Free consultation. **USA only** adds Free interview training.
    - These cards carry a small "No visa approval is guaranteed" note.
- `src/data/destinations.ts`, `src/data/packages.ts`, `src/data/testimonials.ts` (Usman Raza/Umrah removed), `src/data/faqs.ts`: existing content moved over verbatim.
- Components:
  - `Header`: glass sticky header that shrinks on scroll, with an animated mobile drawer.
  - `Footer`: new. Branding, the 5 links from the spec, Instagram, Facebook, email, both phones and WhatsApp.
  - `VisaCard`: the 🔥 TRENDING badge uses the gold `#FFC271` pill. Price and processing time are prominent.
  - `DestinationCard`, `PackageCard`, `Testimonials`, `FAQAccordion`, `InquiryForm`, `FloatingWhatsApp`, `SectionHeading`, `JsonLd`.
  - Motion primitives in `src/components/motion/`: `Reveal`, `Stagger`, `CountUp`, `Parallax`.
- Routes under `src/app/`:
  - `/` (`page.tsx`), `destinations/`, `tour-packages/`, `visa-services/`, `about/`, `contact/`, `not-found.tsx`.
  - `sitemap.ts` and `robots.ts` (force-static).
  - `template.tsx` for page transitions.
- `public/images/`: logo, hero and destination/package photos, downloaded from the GHL CDN so the site doesn't depend on the GHL account. The Umrah images are not copied.
- `public/llms.txt`: GEO summary of services, prices and contacts.

### Page content changes
- **Home**
  - Hero copy drops "Umrah": "…bespoke tour packages and worldwide visa consulting…".
  - Destinations intro drops "Makkah and Madinah".
  - Remove the Sacred Journey banner and the Umrah packages section.
  - Replace them with a **Trending Visa Destinations** section (the 4 trending cards) and a new **"How our visa service works"** 4-step strip (Share passport → We prepare paperwork → Submission → Visa delivered).
  - The Visa Services teaser drops "Saudia" and links to `/visa-services`.
  - Testimonials, FAQ (with the compact form) and the CTA band stay.
- **/visa-services**
  - H1 plus intro, then the trending grid first, then the other 8 cards.
  - Title: "Visa Services from Pakistan | GG Travels & Tours". Meta description exactly as in the spec.
  - Prices and processing times are plain text, so search engines can read them.
- **/contact:** on desktop, contact info sits on the left (clickable `tel:`, `mailto:`, both WhatsApp buttons, Instagram, Facebook, address placeholder) and the full form on the right. On mobile they stack.
- **/destinations, /tour-packages:** the full existing card sets, each with "Get Free Quote" / "Book Now" links to WhatsApp with destination- or package-specific messages.
- **/about:** existing brand line and stats. Company story and team are `TODO` placeholders; no details are invented.
- **Nav:** Home, Destinations, Tour Packages, Visa Services, About Us, Contact Us, plus the existing "Free Consultation" button linking to `/contact`.

### Motion & polish (prefers-reduced-motion respected)
- `MotionConfig reducedMotion="user"` is set globally.
- Hero: parallax background and staggered headline reveal. Stats count up when they scroll into view.
- Cards: fade/slide-up reveal with stagger on scroll, hover lift, image zoom, and a subtle pulse on the trending badge.
- Page fade/slide transition in `template.tsx`. FAQ answers animate their height.
- Floating WhatsApp button (general number), with a spring entrance.
- Tap targets are at least 44px. No horizontal overflow at 360px.

### SEO / AEO / GEO
- Per-page `metadata`: title, description, canonical, Open Graph/Twitter cards.
- One H1 per page, with H2/H3 below it in order. Every image has descriptive alt text.
- JSON-LD:
  - `TravelAgency` (site-wide, address omitted until supplied);
  - `FAQPage` (home);
  - `Service` + `OfferCatalog` with PKR prices (visa page);
  - `BreadcrumbList` on subpages.
- Also: `sitemap.xml`, `robots.txt`, `llms.txt`, and internal links between the visa, destination and contact pages.

### Verification
1. `npm run build` succeeds, and `out/` contains every route.
2. Serve `out/` locally and use the `run` skill to screenshot each page at 375, 768 and 1440 px. Check for overflow, layout and animations.
3. `grep -riE "umrah|hajj|makkah|madinah|haram|ziyarat|nusuk|pilgrim|saudi"` over `src/` and `out/` returns nothing.
4. A script crawls `out/`. It checks that every internal href resolves, lists every `wa.me` link with its decoded message, and asserts UK/USA/Schengen → 923229922640 while all others → 923350560505.
5. Spec QA checklist: all 12 destinations, trending order and badges, all four prices/times exact, documents correct, USA-only interview training.
6. Form, once the user supplies the Web3Forms key in `.env.local`:
   - send a real test inquiry;
   - confirm it lands in the Gmail inbox;
   - confirm the success message appears only after the API responds;
   - with no key, confirm no fake success.
7. Creating the GitHub repo, pushing, and enabling Pages are outward-facing steps. They wait for the user's go-ahead after the local build is verified.

## Delegation
When handing work to a subagent, use the `worker` agent instead of `fork`, unless the task needs this conversation's full context.
