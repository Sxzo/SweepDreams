# Sweep Dreams — Design System

> **Never wake up to a ticket.**
> A free, dead-simple tool that emails Chicagoans the night before street sweeping comes down their block — so the car's already moved before the signs go up.

Sweep Dreams is a small civic web tool, not an app empire. The whole product is six honest pages: **landing → ward search → enter email → confirm email → confirmation → edit alerts.** The design system exists to keep that handful of screens calm, trustworthy, and unmistakably Chicago.

There was **no existing codebase or Figma** for this system — it was built from the brand brief. Treat everything here as the source of truth.

---

## The idea in one line
Take the two things Chicago drivers hate — street-sweeping tickets and reading the tiny temporary signs — and replace them with one quiet email. The name is the joke and the promise: you get to keep *sweep-dreaming*.

## Brand pillars
1. **Calm, not loud.** This is a tool that lets you stop thinking. The UI should feel like a good night's sleep, not a notification storm.
2. **Civic Chicago.** The Chicago flag is the entire visual identity: sky-blue bars, the six-pointed star, flag red. The star doubles as a "dream / twinkle" mark.
3. **Functional minimalism.** One job per screen. A big address field, a clear map, a single button. No dashboards-for-the-sake-of-dashboards.
4. **A map that orients you.** People trust what they can see. Every ward result is anchored by a clean map showing *your* block and *the* sweep route.

---

## CONTENT FUNDAMENTALS

**Voice:** a calm, dryly funny neighbor who has your back. Confident, never corporate, never panicky.

- **Person & tense:** Second person, present tense. "We'll email you the night before. Move the car, go back to bed." We do the worrying; *you* keep sleeping.
- **Casing:** Sentence case everywhere — headlines, buttons, labels. The only ALL-CAPS is the small mono eyebrow/overline (e.g. `CHICAGO STREET SWEEPING · APRIL–NOVEMBER`) and mono civic data (`WARD 32`, `TUE · 9 AM–12 PM`).
- **Tone:** warm and lightly witty, never goofy. The humor lives in *restraint* and the occasional wink ("the in-laws in Ward 47"), not in jokes or exclamation points.
- **Punctuation:** at most one exclamation point on a page, usually none. Em dashes for the conversational aside. No emoji, ever.
- **Length:** short. A headline is ≤ 5 words. A supporting line is one breath. If a sentence can lose words and keep its meaning, cut them.
- **Honesty cues:** always restate the deal near any email field — "Free, no account. We never share your email or send anything but sweeping reminders." Trust is the product.

**Tagline system**
- Primary: **"Never wake up to a ticket."**
- Hero variant: **"Sweep dreams, not tickets."** ("tickets" set in sky blue.)
- Confirmation: **"You're all set."** / "Ward 32 is covered."

**Say / Don't say**
- ✅ "Tell us your address. We'll watch the calendar."
- ✅ "Move the car before 9 AM on the even side."
- ❌ "Sign up now to receive important street cleaning notifications!!"
- ❌ "Unlock your personalized sweeping dashboard."

---

## SIGNATURE: THE TICKET MOTIF

The whole product exists because of one object — the bright-orange Chicago street-cleaning **violation notice**. So we made it the brand's party trick instead of hiding from it.

- **`TicketStub`** is a pixel-faithful recreation of the real ticket: orange "City Of Chicago / VIOLATION NOTICE" band, dot-matrix monospace fields (Issue No / Date / Time / Officer / Zone Assignment = **Ward** / Location / Code / STREET CLEANING), the boxed grid, the vertical barcode strip, and "Due Now: $60.00." It ships in two variants:
  - `variant="violation"` — the dreaded real thing. UNPAID, $60.00 due, red.
  - `variant="protected"` (default) — the **flip**: "Sweep Dreams / NON-VIOLATION NOTICE", "*** MOVE THE CAR, GO BACK TO BED", "STREET SWEEPING — COVERED", and **Due Now: ~~$60.00~~ $0.00** in green. A keepsake you'd screenshot.
- **`TicketTear`** is the signature loading/success moment: after you confirm, a real **violation** ticket appears, then **rips in half down a jagged perforation and the two pieces fling away**, revealing "You're covered." It's the emotional payoff — you literally tear up the $60 ticket. Use it once per flow; it's a *moment*, not a pattern.
- **Fonts & color borrowed faithfully:** the ticket uses `JetBrains Mono` for the printed data (the brand's civic mono, doubling as the dot-matrix printer look), a bold sans for the band, the `--ticket-orange` band, `--ticket-paper` warm white, and `--ticket-ink` near-black. Keep the parody *accurate* — the joke only lands because the layout is real.
- ⚠️ The printed data uses JetBrains Mono as a stand-in for the ticket's true dot-matrix printer font. If you want it even more authentic, swap in an OCR-A / dot-matrix face (e.g. "Spline Sans Mono" or a license-cleared printer font).

---

## VISUAL FOUNDATIONS

**Color** — built straight off the Chicago flag, with a clear job for each:
- **Night / navy `#0E2238`** is the workhorse for *primary actions and text*. Sophisticated, high-contrast, calm. (Not the bright blue — that's the accent.)
- **Chicago sky blue `#41B6E6`** (flag light-blue, Pantone 298) is the *brand accent*: links, the star, map highlights, the accent button. It carries identity but rarely sits under white text.
- **Chicago flag red `#BA0C2F`** (Pantone 200) means one thing: **the ticket / the alert.** Sweep-soon banners, "next up", unsubscribe. Used sparingly so it stays urgent.
- **Civic green `#1F8A5B`** = *protected / confirmed / you're covered.* The reassurance color.
- **Star gold `#F4C44A`** is a rare flourish on success moments only.
- **Ticket orange `#E8531C`** is the *object color of the ticket itself* — the iconic Chicago violation-notice band. It powers the `TicketStub` parody and ticket-themed moments. It is deliberately **not** the alert color (that's red); orange is "the ticket as a thing," used playfully.
- **Surfaces** are cool and bright: page `#F4F8FB` (cloud), cards pure white, sunk areas a hair of sky tint. Neutrals are slightly blue-tinted (`--ink-*`) so grays never feel warm or muddy.

**Typography** — `Hanken Grotesk` for everything (a friendly modern geometric grotesk), `JetBrains Mono` for civic data.
- **Display** is heavy (800) and tightly tracked (`-0.03em`) — confident but not shouty. 64 / 48 / 36px.
- **Body** is 16px at a generous `1.55` line-height for easy reading.
- **Mono** is the signature texture: ward numbers, dates, time windows, eyebrows. It reads like an official-but-friendly ticket stub and gives the brand its civic feel. Use it for *data*, never for prose.

**Backgrounds** — flat, bright, no gradients, no photos, no noise/grain. The only "imagery" is the **vector ward map**: a stylized Chicago street lattice with a tinted ward polygon, a dashed red sweep route, parks, the river, and a star location pin. It's a brand illustration, not a real tile map.

**Shape & elevation**
- **Corner radii** are soft but not bubbly: buttons/inputs 10px, cards 20px, the hero/map panel 28px, pills/badges fully round.
- **Shadows** are low and cool (navy-tinted, never gray/black): `xs–lg` for cards, a deeper `--shadow-map` to float the map. Cards = 1px hairline border + a soft `shadow-sm`. No hard drop shadows, no glows.
- **Borders** are 1px `--ink-100` hairlines; inputs use a 1.5px `--ink-200` that turns sky-blue on focus.

**Motion** — calm, no bounce. One easing curve (`cubic-bezier(0.22,0.61,0.36,1)`), 120–360ms.
- **Hover:** buttons lift 1px and deepen one shade; links go sky-700. Cards may lift slightly when `interactive`.
- **Press:** settle back down (no aggressive shrink).
- **Focus:** a 3px sky-blue ring (`--ring`).
- The only looping animation allowed is the slow dashed crawl of the sweep route on the map.

**Transparency & blur** — used once, deliberately: the sticky header and the map's floating legend use `backdrop-filter: blur` over translucent white so content scrolls softly beneath. Everywhere else surfaces are solid.

**Layout** — centered max-width containers (1140 wide; 560 for forms). Form screens are single-column and centered. Generous vertical rhythm on the 4px grid. The header is sticky; nothing else is fixed except the prototype screen-jumper in the kit demo.

---

## ICONOGRAPHY

- **Icon set:** **Lucide** (lucide.dev, MIT) — clean 24×24 line icons, 2px stroke, round caps/joins. They match the brand's calm civic line style. In the web UI kit they're inlined as small React components in `ui_kits/web/icons.jsx` (Mail, MapPin, Bell, Check, CheckCircle, ArrowRight, Search, Moon, Pencil, X, Calendar, Clock, Car). For production, install `lucide-react` and use the same names.
  - ⚠️ **Substitution flag:** Lucide is a *chosen* set (no brand icon font was provided). If you have a preferred icon library, swap it here.
- **The star is not an icon — it's the logo.** The Chicago six-pointed star (`StarMark` / `StarMarkOutline`, also `assets/star-mark.svg`) is the brand glyph. Use it for the logo lockup, map pins, and success flourishes — keep it a single solid brand color, never gradient or duplicate it as decoration.
- **Stroke weight:** keep all line icons at Lucide's default 2px so they sit consistently next to body text. Use `currentColor` and let the parent set the color (usually `--ink-400` for adornments, `--sky-600` for feature tiles).
- **No emoji. No unicode-glyph icons.** Civic, not casual.

---

## VISUAL ASSETS

- `assets/star-mark.svg` — the Chicago six-pointed brand star (sky blue fill).
- `assets/wordmark.svg` — full "Sweep Dreams" lockup (star + wordmark).
- Live, tintable versions: the `StarMark`, `StarMarkOutline`, and `Logo` components.

---

## INDEX / MANIFEST

**Foundations (root)**
- `styles.css` — the single entry point consumers link. `@import`s only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.

**Components** (`components/<group>/` — React, import via the compiled namespace)
- `brand/` — `StarMark`, `StarMarkOutline`, `Logo`
- `core/` — `Button`, `IconButton`, `TextField`, `Card`, `Badge`, `Switch`
- `sweep/` — `WardBadge`, `TicketStub`, `TicketTear`
- `feedback/` — `Banner`

**Foundation specimen cards** (`guidelines/*.html`) — Colors, Type, Spacing, Brand. Rendered in the Design System tab.

**UI kit** (`ui_kits/web/`) — the full interactive product: `index.html` (state-machine shell), `components.jsx` (local mirror of the primitives so the kit runs standalone), `icons.jsx`, `ticket.jsx` (the parody ticket + tear animation), `Map.jsx` (the stylized ward map), `screens.jsx` (Landing, ZoneSearch) and `screens2.jsx` (EnterEmail, ConfirmEmail, TearLoader, Confirmation, EditAlerts).

**Other**
- `assets/` — logo SVGs.
- `SKILL.md` — Agent-Skills-compatible entry for using this system elsewhere.

> Components render in cards via the compiled bundle `_ds_bundle.js` and the namespace reported by `check_design_system` (`window.SweepDreamsDesignSystem_…`). The bundle, manifest, and adherence config are generated automatically — don't hand-edit them.
