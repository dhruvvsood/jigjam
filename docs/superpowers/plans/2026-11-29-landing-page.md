# Jigjam Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the Jigjam marketing landing page in a new `jigjam-web` Next.js app, matching the Figma desktop (1440) and mobile (390) frames.

**Architecture:** A Next.js App Router project with one static route (`/`) built from small section components. All copy lives in one `content.ts` file. Simple UI (buttons, chips, cards, text) is real HTML and CSS using design tokens from the Figma variables. Complex illustrations (the 3D table, piece fans, step art, cut patterns) are exported from Figma as images and placed exactly where the design puts them. Two placeholder routes (`/new`, `/t/[code]`) give the buttons somewhere to go until the game exists.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, `next/font/google` (Fraunces, DM Sans, Caveat), Vitest + Testing Library.

**Spec:** `docs/PRD.md` (section F1 · Landing page, Design references, Design tokens). Figma file `63MKHA4kAjcrOlkoycoRPk`, desktop frame `5:2`, mobile frame `15:143`.

## Global Constraints

- Product name is **Jigjam** everywhere. Replace every "Piecemeal" / `piecemeal.gg` from the Figma frames with "Jigjam" / `jigjam.gg`.
- Tokens (exact): paper `#F5EFE4`, paper-deep `#EDE3D0`, card `#FFFBF4`, felt `#3D5646`, felt-deep `#2F4537`, ink `#2A2723`, soft `#6B645A`, on-dark `#FFF8EC`, line `#DCD0BC`, terracotta `#C65D3B`, sage `#7E9C7A`, blue `#6F93B0`, mustard `#E2A93B`, blush `#E59A93`.
- Fonts: Fraunces (headings, `font-variation-settings: "SOFT" 0, "WONK" 1`), DM Sans (body/UI, `"opsz" 14`), Caveat Bold (handwritten eyebrows).
- Tactile shadow on buttons and key cards: `0 4px 0 0 #2A2723`. Card elevation: `0 8px 24px rgba(42,39,35,0.08)`.
- Layout matches Figma at 1440 px and at 390 px; no horizontal scroll from 320 px up.
- Copy is the Figma copy, except: name swap above, and the piece-size pills show the 8 v1 presets (12 · 24 · 48 · 100 · 150 · 300 · 500 · 1000) with 100 highlighted.
- Game modes other than Cozy Co-op and cuts other than Classic carry a small "Soon" tag. They are not v1 features (PRD non-goals); the sections stay because Dhruv wants the page to match Figma.
- Join codes: 6 characters from `ABCDEFGHJKMNPQRSTVWXYZ23456789` (30 characters; no 0, O, 1, I, L, U).
- Lighthouse performance ≥ 90 on mobile.
- Dependencies are installed on Dhruv's Windows machine with `npm install`; never commit `node_modules` or `.next`.

## Review Focus

1. **Typed codes with spaces, dashes or lower case** ("pq4 82x", "pq4-82x"): normalise to `PQ482X` and accept. Test in Task 5.
2. **Codes containing look-alike characters** (O, 0, I, 1, L, U) or wrong length: the button stays disabled and the field says "Codes are 6 letters or numbers, like PQ4-82X". Test in Task 5.
3. **Narrow phones (320 px)**: nothing overflows sideways; the hero illustration scales down. Checked in Task 6 with a 320 px screenshot.
4. **Keyboard users**: the join dialog opens with focus in the field, Escape closes it, and focus returns to the button. Test in Task 5.
5. **Reduced motion**: hover lifts and floating animations are off under `prefers-reduced-motion`. Checked in Task 6.

---

### Task 1: Scaffold `jigjam-web` with tokens and fonts

**Files:**
- Create: `jigjam-web/package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`, `next-env.d.ts`
- Create: `jigjam-web/src/app/layout.tsx`, `src/app/globals.css`
- Test: `jigjam-web/src/app/layout.test.tsx`

**Interfaces:**
- Produces: Tailwind theme colours `paper paper-deep card felt felt-deep ink soft on-dark line terracotta sage blue mustard blush`; font utilities `font-display` (Fraunces), `font-sans` (DM Sans), `font-hand` (Caveat); shadow utilities `shadow-tactile`, `shadow-card`.

- [ ] **Step 1:** Write `layout.test.tsx`: render `RootLayout` with a child; assert `<html lang="en">` and that the body has the three font variable classes.
- [ ] **Step 2:** Run `npm test` → FAIL (no layout).
- [ ] **Step 3:** Create the config files and `layout.tsx` (fonts via `next/font/google` with CSS variables `--font-fraunces`, `--font-dm-sans`, `--font-caveat`; Fraunces axes `SOFT`, `WONK`, `opsz`). `globals.css` uses `@import "tailwindcss"` and an `@theme` block with the tokens above. Metadata: title "Jigjam — jigsaw puzzles with friends", description from the hero subline.
- [ ] **Step 4:** Run `npm test` → PASS; `npm run build` → succeeds.
- [ ] **Step 5:** Commit `chore: scaffold jigjam-web with tokens and fonts`.

### Task 2: Export illustrations from Figma

**Files:**
- Create: `jigjam-web/public/landing/*.png|svg` and `jigjam-web/src/content/assets.ts`

**Interfaces:**
- Produces: `assets` object in `src/content/assets.ts` with keys `logoMark`, `heroTable`, `heroTableMobile`, `stepPick`, `stepLink`, `stepBuild`, `liveBoard`, `floatingPieces`, `cutClassic`, `cutWobbly`, `cutHoneycomb`, `cutWhimsy`, `cutRibbons`, `modeIcons.{coffee,flag,hourglass,gift,images,shuffle,calendar,plus}`, `ctaPieces.{tl,tr,bl,br}`, `bulletPiece.{mustard,blue,blush,sage}`. Each value is `{ src: string; width: number; height: number }` at the Figma frame size.

- [ ] **Step 1:** For each node, call `download_assets` (PNG at 2x for raster scenes, SVG for vectors), save under `public/landing/` with the key name. Keep scenes that include their own text, such as cursor name tags, as images.
- [ ] **Step 2:** Check that every file exists, is non-empty, and has the expected aspect ratio (`file` / `identify` on the VM).
- [ ] **Step 3:** Commit `feat: add landing illustrations exported from Figma`.

### Task 3: Shared UI pieces

**Files:**
- Create: `src/components/ui/Button.tsx`, `Chip.tsx`, `Avatar.tsx`, `Logo.tsx`, `SectionHeading.tsx`
- Test: `src/components/ui/Button.test.tsx`

**Interfaces:**
- Produces:
  - `Button({ variant: 'primary'|'secondary'|'dark', href?: string, onClick?, children, className? })` renders `<a>` (Next `Link`) when `href` is set, else `<button>`. Primary = terracotta fill + ink 2px border + tactile shadow; secondary = card fill + ink border + tactile shadow; dark = ink fill, no border. Pill radius, 16/28 padding, DM Sans SemiBold 17.
  - `Chip({ children, active? })`.
  - `Avatar({ initial, color: 'mustard'|'blue'|'blush'|'sage'|'terracotta', size?: number })`.
  - `Logo({ size?: number; tone?: 'ink'|'on-dark' })` = mark + "Jigjam" wordmark.
  - `SectionHeading({ eyebrow, title, sub?, tone?: 'light'|'dark', align?: 'center'|'left' })`.

- [ ] **Step 1:** Write tests: `Button` with `href="/new"` renders a link to `/new`; without `href` renders a `button`; `variant="primary"` has class `bg-terracotta`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the five components with the Figma values (from `get_design_context` of the component nodes `2:6`, `2:8`, `2:10`, `2:18`, `2:20`). Buttons press down 2px with the shadow shrinking on `:active`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: add shared landing UI components`.

### Task 4: Landing sections and copy

**Files:**
- Create: `src/content/landing.ts` (all copy), `src/features/landing/{Nav,Hero,MadeForStrip,HowItWorks,LiveHands,TableFeature,GameModes,CutsAndSizes,UseCases,Faq,FinalCta,Footer}.tsx`
- Modify: `src/app/page.tsx`
- Test: `src/app/page.test.tsx`

**Interfaces:**
- Consumes: Task 2 `assets`, Task 3 components.
- Produces: `landing` object with `hero`, `madeFor`, `steps`, `live`, `table3d`, `modes`, `cuts`, `sizes`, `useCases`, `faq`, `finalCta`, `footer` keys; section components take no props and read `landing`.

- [ ] **Step 1:** Write `page.test.tsx`: render `<Home />`; assert headings "Pull up a chair. The puzzle’s already on the table.", "From photo to party in under a minute.", "See every hand on the table.", "Pieces you can almost pick up.", "Seven ways to play. Zero ways to get bored.", "Cut it your way.", "Made for the moments in between.", "Good questions, short answers.", "The table’s set. Who are you calling?"; assert no text "Piecemeal"; assert 8 size pills with "100" marked `aria-current="true"`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build each section from its Figma node's `get_design_context` (nav and hero `5:16`, strip `6:29`, how `6:40`, live `6:84`, 3D `6:144`, modes `7:58`, cuts `7:160`, use cases `7:266`, FAQ `7:287`, final CTA `7:322`, footer `7:333`) using flex/grid layout, not absolute positions. Nav links scroll to `#how`, `#modes`, `#sizes`, `#faq`. FAQ uses `<details>`/`<summary>` so answers are open on desktop like the design.
- [ ] **Step 4:** Run → PASS; `npm run build` → succeeds.
- [ ] **Step 5:** Commit `feat: build landing sections from Figma`.

### Task 5: Join with a code

**Files:**
- Create: `src/lib/tableCode.ts`, `src/features/landing/JoinCodeDialog.tsx`, `src/app/t/[code]/page.tsx`, `src/app/new/page.tsx`
- Test: `src/lib/tableCode.test.ts`, `src/features/landing/JoinCodeDialog.test.tsx`

**Interfaces:**
- Produces: `normalizeCode(input: string): string` (uppercase, strips spaces and dashes); `isValidCode(code: string): boolean`; `formatCode(code: string): string` → `"PQ4-82X"`; `TABLE_CODE_ALPHABET`.

- [ ] **Step 1:** Write tests: `normalizeCode(" pq4-82x ")` → `"PQ482X"`; `isValidCode("PQ482X")` true; `isValidCode("PQ482")` false; `isValidCode("PQ4O2X")` false (letter O); `isValidCode("PQ412X")` false (digit 1). Dialog: clicking "Join with a code" opens a dialog with the input focused; typing "pq4 82x" enables **Join** and submitting calls `router.push("/t/PQ482X")`; typing "pq4o2x" keeps **Join** disabled and shows "Codes are 6 letters or numbers, like PQ4-82X"; Escape closes and focus returns to the trigger.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement with a native `<dialog>`. `/t/[code]` shows a card: "Tables open soon — this is where you'll join PQ4-82X." with **Back home**. `/new` shows "Table creation is coming soon" with **Back home**. Both use the paper background and the `Logo`.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: add join-with-code dialog and placeholder routes`.

### Task 6: Responsive pass and visual check against Figma

**Files:**
- Modify: section components as needed

- [ ] **Step 1:** Build and serve (`npm run build && npm run start`). Screenshot at 1440, 390 and 320 wide.
- [ ] **Step 2:** Compare 1440 with Figma `5:2` and 390 with Figma `15:143`, section by section: spacing, font sizes, colours, every illustration in its slot at the right size. List mismatches.
- [ ] **Step 3:** Fix each mismatch. Add `motion-safe:` to the hover and float animations.
- [ ] **Step 4:** Re-screenshot; confirm 320 px has no horizontal scroll (`document.documentElement.scrollWidth === 320`).
- [ ] **Step 5:** Run `npm test` and `npm run lint` → all pass. Commit `fix: match landing to Figma at desktop and mobile`.
