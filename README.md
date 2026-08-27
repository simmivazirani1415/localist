# Kratya AI — website

A rebuild of kratya.ai against the *Kratya AI — Website Redesign PRD v1.0*.

Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Lucide.
No other runtime dependencies. Every graphic on the site is code — inline SVG, CSS and
React components. There are no images, icon packs beyond Lucide, or video files.

---

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # production build — passes clean
npm run start        # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # next lint
```

Node 18.17+ (built and verified on Node 22).

## Deploy to Vercel

No configuration needed — it is a stock Next.js App Router project.

1. Push this branch to GitHub.
2. In Vercel: **Add New → Project**, import the repo.
3. Framework preset resolves to **Next.js**. Leave build command (`next build`),
   output directory and install command at their defaults.
4. Deploy. There are no environment variables, no external services and no
   backend, so the first deploy is the finished site.

To point `kratya.ai` at it: Vercel → Project → Settings → Domains → add the domain
and follow the DNS records it shows.

---

## What is where

```
app/
  layout.tsx              nav + footer + demo-modal provider, font links, metadata
  page.tsx                homepage — composes the fourteen sections in PRD order
  products/page.tsx       product index
  products/[slug]/        template, statically generated for all six products
  performance-bpo/        the human side of AI
  about/  careers/  privacy/  not-found.tsx
  icon.svg                favicon, drawn in code

components/
  Nav  Footer  DemoModal  DemoNudge  ProductPage
  home/       Hero HeroConversation TrustStrip Positioning HowItWorks Storyboard
              Metrics ProofStory ProductExplorer ProductGlyph TryTheLoop
              OperatingLoop HumanLoop IndustryExplorer SecurityStrip
              DemoTimeline FinalCta
  consoles/   ConsoleFrame ProductConsole ConversationConsole FluteConsole
              GranthConsole SutraConsole PulseConsole CompassConsole
  ui/         Reveal CountUp Illustrative SectionHeading Mark MiniVisual DemoButton

lib/
  site.ts  products.ts  industries.ts  metrics.ts  clients.ts  loop.ts
  how-it-works.ts  careers.ts  about.ts  demo.ts  demo-data.ts
```

**All copy, metrics and product data live in `/lib`.** Nothing is hardcoded in JSX,
so content can be edited without touching a component.

## Editing content

| You want to change | Edit |
| --- | --- |
| Nav, footer, email, tagline | `lib/site.ts` |
| The four headline metrics | `lib/metrics.ts` |
| Product names, copy, capabilities | `lib/products.ts` |
| Industry tiles and customer lines | `lib/industries.ts` |
| The operating-loop nodes | `lib/loop.ts` |
| Post-booking timeline, how-it-works steps | `lib/how-it-works.ts` |
| Careers values, hiring steps, open roles | `lib/careers.ts` |
| The seeded conversations in every console | `lib/demo-data.ts` |
| Colours, type scale, radii | `tailwind.config.ts` |

**Client logos.** `lib/clients.ts` exports an empty `clientLogos` array, so the trust
strip renders the verified industry categories. Add entries to that array and the
component swaps to logos automatically — no component change.

**Wiring up the demo form.** Every CTA on the site funnels into one function:
`submitDemoRequest()` in `lib/demo.ts`. It currently logs to the console. Replace the
body with a `fetch` to your endpoint and the whole site is wired.

**Open roles.** `openRoles` in `lib/careers.ts` is empty, so the careers page shows the
write-in path. Add role objects and the list renders instead.
