# GG Travels & Tours — website

Static Next.js site (App Router, Tailwind CSS v4, Motion/Framer Motion, Lenis smooth scroll), exported to `out/` and hosted on GitHub Pages at https://ggtravels.tours.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to ./out
```

## Where to edit content

| What | File |
|---|---|
| Phone numbers, email, WhatsApp routing, Instagram/Facebook URLs, address | `src/config/site.ts` |
| Visa destinations, prices, processing times, documents, WhatsApp messages | `src/data/visas.ts` |
| Destinations, testimonials, FAQs, hero copy | `src/data/content.ts` |

Items still to supply (search for `TODO(client)`): business address.

## Adding or replacing photos

Put the photo in `public/images/` as a `.webp` file, then run:

```bash
npm run images
```

This creates the smaller phone/tablet sizes (e.g. `hero.w640.webp`) and updates `src/data/image-manifest.json`, so each device downloads the right size.

## Contact form → Gmail (Web3Forms)

GitHub Pages can't run server code, so the form posts to [Web3Forms](https://web3forms.com), which emails each inquiry to **ggtravelsandtourspk@gmail.com**.

1. Go to https://web3forms.com, enter `ggtravelsandtourspk@gmail.com`, and copy the access key they email you.
2. Local: create `.env.local` (git-ignored) containing `NEXT_PUBLIC_WEB3FORMS_KEY=<your key>`, then run `chmod 600 .env.local`.
3. GitHub: go to Repo → Settings → Secrets and variables → Actions → New secret, and add `NEXT_PUBLIC_WEB3FORMS_KEY`.

Until the key is set, the form shows a "not configured" notice and never pretends to send. The success message appears only after Web3Forms confirms delivery.

## Deploy (GitHub Pages)

The workflow `.github/workflows/deploy.yml` builds on every push to `main` and publishes `out/`. `public/CNAME` is set to `ggtravels.tours`. To switch the domain from GoHighLevel to GitHub Pages, update DNS at your registrar:

- `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www` pointing to `<github-username>.github.io`

Then enable **Enforce HTTPS** in Repo → Settings → Pages.

## Image credits

The client's own photos come from the original GoHighLevel site. These additional photos are openly licensed:

| File | Title / creator | License | Source |
|---|---|---|---|
| `thailand-islands.webp` | Long-tail boats at Phi Phi Island — Akramul Hasan | CC0 1.0 | https://wordpress.org/photos/photo/2146972ff9/ |
| `bali-terraces.webp` | Rice terraces, Bali — Vyacheslav Argenberg | CC BY 4.0 | https://commons.wikimedia.org/w/index.php?curid=152722165 |
| `uzbekistan.webp` | Sher Dor Madrasa, The Registan, Samarkand — Fabio Achilli | CC BY 2.0 | https://commons.wikimedia.org/w/index.php?curid=109954549 |

CC BY photos are credited on the `/photo-credits/` page, linked from the footer.
