# RICH PROTOCOL

Elite trading, crypto, and affiliate conversion system.

---

## STACK

| Layer    | Tech                        | Version  |
|----------|-----------------------------|----------|
| Framework| Next.js App Router          | 14.2.5   |
| Language | TypeScript                  | 5.x      |
| Styling  | Tailwind CSS                | 3.4.x    |
| Fonts    | next/font/google            | built-in |
| Deploy   | Vercel                      | —        |

---

## QUICKSTART

```bash
npm install
npm run dev
# → http://localhost:3000
```

## PRODUCTION BUILD

```bash
npm run build
npm start
```

## DEPLOY TO VERCEL

```bash
npm i -g vercel
vercel --prod
```

Or connect GitHub repo at **vercel.com/new** — auto-detected as Next.js.

---

## FILE STRUCTURE

```
rp/
├── app/
│   ├── layout.tsx          ← Root layout, fonts, metadata
│   ├── page.tsx            ← / Disclaimer gate
│   ├── home/page.tsx       ← /home System hub
│   ├── trading/page.tsx    ← /trading Trading system + calculator
│   ├── crypto/page.tsx     ← /crypto Crypto system
│   ├── affiliate/page.tsx  ← /affiliate Affiliate system
│   └── terms/page.tsx      ← /terms Legal
├── components/
│   ├── ui/
│   │   ├── Button.tsx      ← ButtonPrimary (gold/outline/ghost)
│   │   ├── SectionBlock.tsx← Panel wrapper with tag
│   │   └── GoldDivider.tsx ← Gold gradient rule
│   ├── Nav.tsx             ← Fixed top navigation
│   ├── Footer.tsx          ← Global footer + legal text
│   ├── PageShell.tsx       ← Nav + Footer layout wrapper
│   ├── DisclaimerGate.tsx  ← Full-screen gate + localStorage
│   └── RiskCalculator.tsx  ← Interactive risk calculator
├── lib/
│   ├── constants.ts        ← Affiliate links, site config, nav
│   └── utils.ts            ← cn(), formatUSD(), formatDecimal()
├── styles/
│   └── globals.css         ← Tailwind base, animations, utilities
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── vercel.json
```

---

## CUSTOMIZATION

### Replace Affiliate Links
Open `lib/constants.ts` and replace the placeholder URLs:

```ts
export const AFFILIATE_LINKS = {
  trading:   'https://your-actual-trading-link.com',
  crypto:    'https://your-actual-crypto-link.com',
  affiliate: 'https://your-actual-affiliate-link.com',
}
```

### Reset Disclaimer Gate (dev)
```js
// Browser console:
localStorage.removeItem('rp_disclaimer_accepted')
```

---

## ROUTES

| Route        | Purpose                         |
|--------------|---------------------------------|
| `/`          | Disclaimer gate (localStorage)  |
| `/home`      | System hub — 3 navigation cards |
| `/trading`   | Trading system + risk calculator|
| `/crypto`    | Crypto system + market cycles   |
| `/affiliate` | Affiliate funnel system         |
| `/terms`     | Legal disclaimers               |

---

*This is not financial advice. All investments carry risk.*
