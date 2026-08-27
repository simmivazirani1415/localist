# Build notes — Kratya website redesign

Answers to Section 13 of the PRD: what was built, what changed, what was assumed, and
what needs founder confirmation.

---

## 1. What was built, page by page

**Homepage** — the fourteen sections of Section 4, in order:

| § | Section | What it is |
| --- | --- | --- |
| 4.1 | Navigation | Sticky, compacts from 72px to 56px on scroll. Nothing else. |
| 4.2 | Hero | Copy left, the animated conversation right. |
| 4.3 | Trust strip | Directly under the hero. Industry marquee, pausable on hover. |
| 4.4 | Positioning | "AI can answer. People can solve." plus the one-operation kicker. |
| 4.5 | How it works | Three steps driving a synced three-frame storyboard. |
| 4.6 | Metrics | Four outcomes on the dark surface, counting up on entry. |
| 4.7 | Proof story | Problem → What Kratya did → Result, click-through. |
| 4.8 | Product explorer | Six draggable cards, each with a mini UI and a "Try it" demo. |
| 4.9 | Try the loop | Three-pane console: conversations · live conversation · quality. |
| 4.10 | Operating loop | The circular five-node loop. Auto-advances, then hands over. |
| 4.11 | Performance BPO | Human-side positioning plus the four verified proof points. |
| 4.12 | Industries | Six expanding tiles, each with a real customer line. |
| 4.13 | Security | Three plain rows. Reassurance, not spectacle. |
| 4.14 | After you book | Four-step timeline (**timings need confirmation**). |
| 4.15 | Final CTA | Short. Two buttons. One footnote. |

**`/products`** — index of all six with the loop sequence explained underneath.

**`/products/[slug]`** — the Section 6.1 template, statically generated for all six.
Structure: name → positioning → interactive console → how it works → three
capabilities → proof → how it works with humans → CTA → the other five products.
**Lens is the full-fidelity reference build** (§6.3): scored conversation list, QA
dial, per-criterion breakdown, SOP adherence, sentiment, agent, flagged issue,
recommended action, and the closing line *"This is the loop: score → coach → improve."*
The other five have lighter seeded data but complete, distinct consoles.

**`/performance-bpo`** — §4.11 expanded: the four proof points, what a person actually
receives at handoff (reusing the escalate storyboard frame), four operating beliefs,
and the loop strip.

**`/about`** — §8. Hero, the six-beat timeline as an editorial list, and the Sanskrit
line set as a pull quote.

**`/careers`** — §7. Culture first (why Kratya, five values), then the visible
five-step hiring process, then roles. `openRoles` is empty, so the page currently
shows the continuous-hiring note and the `careers@kratya.ai` write-in path.

**`/privacy`** — an explicit placeholder. This is the one page that should not be
drafted from a design brief; it needs legal review.

**404** — in voice, with two ways back.

## 2. Main UX changes versus the current site

1. **You can see what Kratya does before you read anything.** The hero visual plays a
   real conversation moving AI → uncertainty → human → resolved → scored. Section 1.2's
   3-second test is answered by the picture, not the paragraph.
2. **Trust moved above the fold-ish.** The industry strip sits directly under the hero
   instead of far down the page.
3. **"How it works" is no longer text.** Three steps drive a synced storyboard showing
   the front line, the handoff packet and the QA output.
4. **Metrics carry their meaning.** Each number has one line saying what it means in
   practice, and the proof story explains where numbers move from.
5. **The six products are touchable.** A horizontal explorer with per-product mini UIs
   and a three-second in-card demo replaces six stacked cards.
6. **The operating loop is an interaction.** Five text steps became a circular loop that
   auto-advances until you touch it, then hands over control.
7. **You can use the product on the homepage.** The three-pane console replays real
   conversation flows against seeded data.
8. **The long paragraph before the CTA is gone.** Three sentences and two buttons.
9. **What happens after you book is now visible** (§4.14) — the gap the founder review
   flagged.
10. **One demo modal sitewide.** Three light steps that reflect your answers back with
    a matching visual, rather than a lead form.

## 3. Main interactive elements and how they work

- **Hero conversation** (`components/home/HeroConversation.tsx`) — seven beats over
  ~15s, looping. Play/pause, restart, skip-to-end, and a progress bar. A side rail
  tracks who is handling it, AI confidence, and the QA card that appears at the end.
- **Storyboard** (§4.5) — auto-advances while in view, hands control to the visitor on
  first click or focus.
- **Product explorer** — native scroll + snap, click-and-drag on mouse, arrow buttons on
  desktop, swipe on mobile. "Try it" runs a four-frame, three-second demo inside the card.
- **Conversation console** (§4.9, and Lens at §6.3) — pick a conversation, watch it
  replay turn by turn with tool-call chips and confidence readings, then the QA panel
  resolves with the per-criterion breakdown.
- **Operating loop** (§4.10) — an SVG ring with real buttons layered over it, so it is
  keyboard-operable. Auto-advances on a 4.2s cadence until you interact.
- **Industry tiles** — expand to the stake and how Kratya handles it.
- **Demo modal** — three steps, progress dots, back navigation, Escape to close, focus
  trap, focus restored to the trigger on close. Step 3 reflects both answers back in one
  sentence with the matching mini-visual.
- **Demo-completion nudge** (§6.4) — appears once per session, after a delay, only when
  the visitor has actually interacted (see §4 below). Dismissible, never blocks scroll.
- **Five product consoles** — Flute (live call with waveform and warm transfer), Granth
  (query typing into cited answers), Sutra (SOP written line by line from a transcript),
  Pulse (metric with its driver and a 12-week sparkline), Compass (readiness scorecard
  with risk ramp).

## 4. Assumptions made

1. **kratya.ai was unreachable from the build environment** (blocked by the network
   egress proxy), so the existing typography, colour system and spacing could not be
   read off the live site as Section 3 asks. Everything visual below is a documented
   default rather than a lift. **This is the single biggest thing to check.**
2. Copy from the PRD was used as the starting point and tightened, keeping meaning.
   Section-heading lines not specified in the PRD were written to match the voice.
3. Only claims in Section 11.1 appear anywhere on the site. No client name, no logo, no
   case-study number, no revenue or ROI figure. `50+ agents` is used, not "1,000+ seats".
4. Every simulated surface carries a visible **Illustrative example** label (§11.3).
5. **The demo nudge fires on real interaction, not autoplay.** The PRD says "last step
   reached, or three-plus interactions". Since the consoles autoplay, a literal reading
   would show a booking prompt to someone who only scrolled past. It now requires at
   least one click before the finished state counts. Say the word and it can revert.
6. The careers page has no live roles, so it sells culture and the write-in path.
   `openRoles` is typed and ready.
7. `/privacy` is a stub pending legal review rather than invented policy text.
8. No dark-mode toggle. The site deliberately alternates light editorial surfaces with
   dark console surfaces; a global theme switch would fight that.

## 5. Defaults chosen (please confirm or replace)

All of these live in `tailwind.config.ts` and `app/globals.css` and can be swapped in
one place.

**Colours** — chosen for the "editorial + enterprise software + operating system"
target. No neon gradients, no purple AI glow, no glassmorphism.

| Token | Hex | Used for |
| --- | --- | --- |
| `paper` | `#FBFAF7` | page ground |
| `paper.sunk` | `#F4F2ED` | alternating section bands |
| `ink` | `#101211` | text, primary buttons |
| `console` | `#101312` | every product console and dark section |
| `clay` | `#BE4A26` | the single accent — active states, drivers, rules |
| `signal.good / warn / risk` | `#2E6B4F` `#A97A16` `#9E2B23` | the score ramp, shared by all six consoles |

**Fonts** — the live site's faces could not be read, so:
Inter Tight (display) · Inter (body) · JetBrains Mono (all data labels and metrics).
Loaded via a `<link>` rather than `next/font` so the build never depends on network
access; each stack falls back to system UI faces. Swap the three `--font-*` variables in
`app/globals.css` when the real faces are known.

**Logo** — the Kratya mark could not be lifted from the live site, so `components/ui/Mark.tsx`
draws a geometric stand-in: a closed loop with one open segment, i.e. the operating loop
mid-cycle. Replace the `<svg>` body (and `app/icon.svg`) with the real mark. Icons are
Lucide throughout, per the PRD.

**Invented demo data** — all of it in `lib/demo-data.ts`, Indian-context and clearly
illustrative: customers (Ananya Iyer, Rohit Bansal, Fatima Sheikh, Devendra Rao), agents
(Meera R., Sahil K., Priya N.), order IDs (ORD-48211, ORD-51192), amounts (₹2,499), and
the Hinglish payout conversation. None of it is real, and each surface says so.

**Numbers that need founder confirmation before launch**

- The §4.14 timings — "usually within a day", "30 minutes". The PRD marks these as
  placeholders.
- Illustrative operating figures shown inside consoles only, never as site claims:
  62% AI-handled volume, QA scores 71–99, 38% automation share, 17% escalation rate,
  the Compass readiness percentages, and the 1.4s/1.6s handoff timings (the site claim
  remains the verified `<2s`).
- `cvsai@kratya.ai` and `careers@kratya.ai` are taken from the PRD — worth confirming
  the first is the right public address.
- The LinkedIn URL in `lib/site.ts` is a best guess and should be replaced.

## 6. Motion, responsive and accessibility

- Every animation is scroll-triggered reveal, count-up, hover, loop advance or
  conversation-state transition. No intro animation, no parallax, no permanently moving
  background — the trust marquee pauses on hover.
- `prefers-reduced-motion` is respected globally in CSS **and** per-component: the hero
  renders its end state instead of playing, consoles show the finished conversation,
  count-ups jump to their final value, loops stop auto-advancing.
- Mobile is not a shrunk desktop: the product explorer becomes a snap carousel, the
  three-pane console stacks and its conversation list becomes a swipeable row rather
  than a nested vertical scroller, and the hero headline scale drops.
- Verified in-browser: single `h1` per page, one `main` landmark, no image without alt,
  no button without an accessible name, skip-to-content link, visible focus rings, and
  the modal's focus trap plus focus restoration.
- Muted text on both light and dark surfaces was measured and adjusted to clear 4.5:1.
- Client JS is lean: ~87 kB shared, 155 kB first load on the homepage. Static routes
  throughout; no images to optimise because there are none.
