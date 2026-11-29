# Jigjam 🧩

**Pull up a chair. The puzzle's already on the table.**

Jigjam turns any photo into a jigsaw puzzle that friends solve together in the browser. One person makes a table, sends a link, and everyone plays on the same board at the same time. Whoever snaps the most pieces wins the crown. When the last piece clicks in, the group gets a share card for Instagram, WhatsApp or Discord.

---

## For everyone (no tech knowledge needed)

### What is it?

Think of a real jigsaw puzzle spread out on a table, with your friends around it. Jigjam is that, online.

- **No app, no account.** You open a link, type a nickname, and you're playing.
- **Your own photos.** Upload a trip photo, your dog, or a group selfie, or pick one of our ready-made pictures.
- **Play together, live.** You see everyone's cursor with their name on it, and you can see which piece each person is holding.
- **A little competition.** Every piece you snap into place is a point. The top scorer gets the crown.
- **Share the win.** At the end you get a nice picture of the finished puzzle with the time and the scores, ready to post.

### Who is it for?

Friend groups who want 10 to 40 minutes of easy fun on a call: college friends, Discord servers, long-distance couples, families.

### How does a game go?

1. **Start a table.** Pick a picture and how many pieces (from 12 up to 1000).
2. **Send the link.** Share it in WhatsApp, Discord or anywhere.
3. **Play.** Everyone drags pieces at once. Pieces snap together with a click.
4. **Finish and share.** See who won, then post the result.

### Where is it now?

This folder holds the plans, the designs and the code. The **landing page** (the website people see first) is built. The playable game comes next. See [docs/PRD.md](docs/PRD.md) for the full plan.

---

## For developers

### What's in this folder

```
jigjam/
├─ README.md            ← you are here
├─ docs/
│  ├─ PRD.md            ← product requirements: what v1 does and why
│  └─ superpowers/plans/ ← step-by-step build plans
├─ jigjam-web/          ← Next.js web app (landing page, lobby, game, share pages)
├─ jigjam-api/          ← Express + Socket.IO game server + Postgres schema
└─ .github/workflows/   ← CI: web.yml and api.yml
```

Everything lives in **one git repository** (a monorepo): `jigjam-web/` and `jigjam-api/` are separate apps with their own `package.json`, deployed from their own folder. Vercel builds the web app with *Root Directory* = `jigjam-web`; Railway runs the API with *Root Directory* = `jigjam-api`. GitHub Actions (`.github/workflows/web.yml` and `api.yml`) only run for the app whose folder changed.

### Tech stack

| Part | Tech |
| --- | --- |
| Web app | Next.js (App Router) · React · TypeScript · Tailwind CSS |
| Game board | PixiJS (WebGL canvas) |
| Real-time | Socket.IO |
| API | Express · TypeScript · Zod |
| Database | Postgres + Drizzle ORM (Docker locally) |
| Images | sharp + Cloudflare R2 |
| Analytics / errors | PostHog · Sentry |
| Hosting | Vercel (web) · Railway or Fly.io (API) |

Design source of truth: the [Figma file](https://www.figma.com/design/63MKHA4kAjcrOlkoycoRPk). Colours, fonts and spacing in the code come from its variables.

### Run the web app locally

You need **Node.js 22 or newer**.

```bash
cd jigjam-web
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the code |
| `npm test` | Run the tests |

Optional keys (PostHog, Sentry, API address) go in `jigjam-web/.env.local`; see `.env.example`. Without them, analytics and error reporting are simply off.

### Run the API locally

You also need **Docker Desktop** for the database.

```bash
cd jigjam-api
npm install
npm run db:up        # Postgres in Docker
npm run db:migrate   # create the tables
npm run dev          # http://localhost:4000/health
```

More in [jigjam-api/README.md](jigjam-api/README.md).

### How the game works (short version)

- The **server decides everything**: where each piece is, who is holding it, whether a drop counts as a snap, and the scores. Browsers show moves instantly and correct themselves if the server disagrees. This keeps the competition fair.
- A puzzle is defined by **image + grid size + a seed number**, so every player's browser draws exactly the same cut.
- There are **no accounts**. Each browser gets a random anonymous ID. The table's creator gets a secret host key.

The full rules, data model, socket events and limits are in [docs/PRD.md](docs/PRD.md).

### Milestones

| Milestone | What | Status |
| --- | --- | --- |
| Landing page | Marketing site from the Figma design | Done — centred 80% column (max 1280px), shrinking pill navbar, back-to-top button (placeholders for /new and /t/CODE) |
| M0 Foundations | Repos, CI, database, analytics | Code done — one monorepo on git, CI per app, API + Postgres schema, deviceId, PostHog, Sentry. Left: push to GitHub, connect Vercel + Railway |
| M1 Solo board | Drag, snap, zoom on one device | Next |
| M2 Multiplayer | Live shared board, scoring, chat | Planned |
| M3 Create, lobby, finish | Upload, piece picker, lobby, results | Planned |
| M4 Share and analytics | Share images, result pages, funnel | Planned |
| M5 Polish and soft launch | Error states, load test, friend groups | Planned |

### Image credits

Built-in puzzle pictures come only from free-licence libraries (Unsplash, Pexels, Pixabay, public-domain museum collections). Each one is listed with its source and licence in `jigjam-web/public/puzzles/CREDITS.md` once added.
