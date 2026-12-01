# GG Travels & Tours — website

Static Next.js site (App Router, Tailwind CSS v4, Motion/Framer Motion, Lenis smooth scroll), exported to `out/` and hosted on GitHub Pages at https://ggtravelsandtours.com.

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

Repo: https://github.com/sherrybutt17-stack/gg-travels. The workflow `.github/workflows/deploy.yml` builds on every push to `main` and publishes `out/`. The custom domain `ggtravelsandtours.com` is set in Repo → Settings → Pages (`public/CNAME` matches). The build reads the Pages base path automatically, so the same code works at `<user>.github.io/gg-travels/` or at the root of the custom domain.

DNS lives at Hostinger (hPanel → Domains → ggtravelsandtours.com → DNS / Nameservers). Replace the existing `@` A records and the `www` record with:

- `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `AAAA` `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (optional, IPv6)
- `CNAME` `www` → `sherrybutt17-stack.github.io`

Once GitHub shows the certificate as issued, tick **Enforce HTTPS** in Repo → Settings → Pages.

## Security

- **Content-Security-Policy**: GitHub Pages can't send custom headers, so `scripts/add-csp.mjs` (run by `npm run build`) writes a CSP `<meta>` into every page. Inline scripts are allowed only by SHA-256 hash, and scripts load only from this site. The only outside address the page may contact is `api.web3forms.com` (the contact form). If you add any third-party script, font, image host or embed, add it to the policy in that file or the browser will block it.
- **Form**: honeypot, length limits, phone pattern, line breaks stripped from fields that go into the email subject, success shown only when Web3Forms confirms.
- **CI**: actions pinned to commit SHAs, GitHub-owned actions only, least-privilege tokens, `npm ci --ignore-scripts`, `npm audit` fails the build on high/critical issues.
- **Repo**: secret scanning + push protection, Dependabot alerts and security fixes, `main` protected from force-push and deletion, wiki/projects off.
- **Not possible on GitHub Pages alone**: HSTS, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` and other response headers. Putting the domain behind Cloudflare (free plan) would allow them.

## Image credits

The client's own photos come from the original GoHighLevel site. These additional photos are openly licensed:

| File | Title / creator | License | Source |
|---|---|---|---|
| `thailand-islands.webp` | Long-tail boats at Phi Phi Island — Akramul Hasan | CC0 1.0 | https://wordpress.org/photos/photo/2146972ff9/ |
| `bali-terraces.webp` | Rice terraces, Bali — Vyacheslav Argenberg | CC BY 4.0 | https://commons.wikimedia.org/w/index.php?curid=152722165 |
| `uzbekistan.webp` | Sher Dor Madrasa, The Registan, Samarkand — Fabio Achilli | CC BY 2.0 | https://commons.wikimedia.org/w/index.php?curid=109954549 |

CC BY photos are credited on the `/photo-credits/` page, linked from the footer.
