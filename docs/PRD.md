# Jigjam — v1 Product Requirements

Nov 29, 2026 · Dhruv Sood · Final name: Jigjam
Living version: https://claude.ai/artifact/T46N9WpNRBjcMVtEsBiJXY · Designs: https://www.figma.com/design/63MKHA4kAjcrOlkoycoRPk

## Overview

Jigjam turns any photo into a jigsaw that friends solve together from one link, and crowns whoever snaps the most pieces. Version 1 ships one loop, done well: create a table, share the link, play on one shared board, finish, share the result.

- **Pitch:** Pull up a chair. The puzzle's already on the table.
- **Who it's for:** friend groups who want 10 to 40 minutes of light fun together on a call: college friends, Discord servers, long-distance couples, families. Not puzzle hobbyists.
- **Why now:** link-and-play party games like Skribbl and Smash Cards prove that "send a link, play in seconds" spreads by itself. The existing multiplayer jigsaws need an install or an account, or look dated.
- **Our edge:** browser-first, no sign-up, a modern cozy design, and finish moments people actually want to post on Instagram and WhatsApp.
- **Also:** a portfolio piece for Dhruv and the first game in a planned collection of small link-to-play games, marketed through Instagram Reels.

The name is final: Jigjam. Launch is in English only.

## Goals, non-goals and success

V1 wins if a stranger can open a friend's link and be snapping pieces in under 20 seconds, and the group wants to post the result.

**Goals**

1. A first-time player goes from opening a link to holding a piece in under 20 seconds, with no account.
2. A host creates and shares a table in under 60 seconds.
3. Competition is fair: the server decides every snap and every point.
4. The game feels physical: instant snaps, a click sound, no lag or jumping pieces.
5. The finish screen produces a share card people actually post.
6. Analytics shows every step of the journey and exactly where players quit.

**Non-goals for v1:** accounts or login, extra game modes, power-ups, piece shapes other than classic, piece rotation, native apps, public matchmaking with strangers, voice or video chat, background music, payments.

**Anti-goals (a failure even if everything technically works):**

- Any sign-up or form wall before the first piece.
- Two players seeing different boards, or two players holding the same piece.
- A board that is frustrating to use on a phone.
- Share cards that look generic or broken in other apps.
- A private photo becoming visible to anyone outside the table.

**Success metrics, first 30 days after public launch**

| Metric | Target |
| --- | --- |
| Tables created | 500 |
| Tables where at least 2 players joined | 60% |
| Started games that finish | 50% |
| Finished games with a share tap | 25% |
| Hosts who create another table within 7 days | 30% |
| New visitors arriving through invite or share links | 40% |

These targets are first guesses. Recalibrate them after the first week of real data.

## Players and journeys

There are two roles and no accounts. The host creates the table, and players join through the link or a 6-character code.

- **Host:** whoever creates the table. A secret host key saved in their browser lets them start, restart, end the game and remove players. If the host leaves, the role passes to the player who has been at the table longest.
- **Player:** anyone with the link. They type a nickname and get a colour automatically. Both are remembered on that device.
- **Solo:** a host can start without inviting anyone. The game works the same with one player.

**Host journey**

1. Opens the landing page and taps **Start a table**.
2. Uploads a photo or picks a built-in picture.
3. Picks a piece count. The preview shows the picture with the cut lines.
4. The lobby shows the invite link and code, with **Copy invite link** and the phone's native share sheet.
5. Friends appear in the lobby as they join. The host taps **Start**.
6. Everyone plays on one board until the last piece snaps.
7. The finish screen shows time, leaderboard and crown, plus **Share the moment** and **Play again**.

**Player journey**

1. Opens the invite link, or types the code on the landing page.
2. Sees the picture thumbnail and who's already there, types a nickname (prefilled if remembered) and taps **Join**.
3. Lands in the lobby, or straight onto the board if the game has already started.
4. Plays, then sees the same finish screen as everyone else.

**Rejoining:** closing the tab and reopening the same link restores the same player, colour and score, as long as the table hasn't expired.

## Game rules

Everyone solves the same puzzle on one shared board. Every correct snap you make scores 1 point, and the most points wins the crown.

**The table**

- The board's outline sits in the middle of the table. Pieces start scattered around it, face up, all upright. There's no rotation in v1.
- Players can pan and zoom their own view. Panning and zooming are never shared.

**Grabbing and holding**

- Pressing a piece grabs it. A piece, or a group of joined pieces, can be held by only one player at a time.
- Held pieces show the holder's colour as an outline, plus their name tag next to their cursor.
- Trying to grab a held piece fails gently with "Kabir's got that one — try another."
- A player holds one piece or group at a time.
- A held piece is released automatically after 10 seconds without movement. This stops hoarding.

**Snapping**

- Dropping a piece close to a correct neighbour, or to its correct spot on the board frame, snaps it into place. "Close" means within 25% of a piece's width.
- Pieces joined to each other off the board move together as a group, like a real jigsaw.
- The server checks every snap. The browser shows it instantly, then corrects itself if the server disagrees.

**Locking and finishing**

- A piece or group that snaps to its correct spot on the board is locked and can't be moved again.
- Before the host taps **Start**, players see the scattered pieces but can't grab them.
- The puzzle is finished when every piece is locked on the board.

**Scoring**

- Each snap is 1 point to the player who dropped the piece, whether it joins another piece or the board.
- Joining two groups at once still counts as 1 snap.
- The live scoreboard shows everyone's points, sorted, with the leader marked.
- The player who places the final piece gets a "Last piece" badge on the finish screen. It's worth no extra points.
- The highest score wins the crown. Ties share it.

**Time and players**

- The clock starts when the host taps **Start** and stops when the puzzle completes. There is no time limit.
- Up to 8 players per table. People can join at any time until the puzzle is finished.
- If a player leaves, their held piece is released and their score stays on the board, greyed out.

**Host controls:** start, remove a player (they can't rejoin that table), end the game early, play again with the same picture, or pick a new picture.

**Helpers (non-competitive):**

- **Peek:** shows the reference picture to you only.
- **Edges:** highlights the loose edge pieces in your view.
- **Reactions:** four emoji that float across everyone's screen.
- **Chat:** a small text chat beside the board (side panel on desktop, Chat button with an unread badge on phones). Messages are up to 200 characters and exist only while the table is open. The host can turn chat off for the table.
- **Sound:** snap clicks and small effects, with a mute toggle. No background music in v1, because groups usually talk on a call or play their own music.

## Feature requirements

V1 has ten features. Each one is done when every "Done when" line passes on desktop Chrome and on a mid-range Android or iPhone.

### F1 · Landing page

- Hero with headline, subline and the 3D-looking table illustration from Figma, plus **Start a table** and **Join with a code**.
- "Join with a code" opens a 6-character code field.
- Sections: how it works (3 steps), see every hand on the table, piece counts, FAQ, final call to action, footer.
- The game modes and cut styles sections from the Figma design become a short "Coming soon" strip.
- **Done when:** Lighthouse performance is at least 90 on mobile; both buttons work; a wrong code shows "No table with that code — check the link?"

### F2 · Create a table

- Step 1, picture: upload (tap or drag and drop) or one of 12 built-in pictures.
- Step 2, pieces: 12 · 24 · 48 · 100 · 150 · 300 · 500 · 1000. Default is 100. 500 and 1000 are labelled "Long session · best on desktop".
- A live preview shows the picture with its cut lines, the real piece count ("~300 → 21 × 14 = 294") and a rough time ("~30 min with 4 people").
- **Open the table** creates it and goes to the lobby.
- **Done when:** upload to lobby takes under 5 seconds for a 10 MB photo on 4G; the photo is never public; the preview's cut matches the game's cut exactly.

### F3 · Lobby and invite

- Shows the picture, piece count, invite link, code and player seats (up to 8).
- **Copy invite link** copies `jigjam.gg/t/CODE?ref=invite_copy`. On phones, a **Share** button opens the native share sheet with a ready message: "Puzzle with us 🧩 jigjam.gg/t/CODE".
- Players appear live with their colour and name. The host sees **Start** and a remove option on each player.
- **Done when:** a joiner shows up on every screen within 1 second; the link preview in WhatsApp and Discord shows the table image and title (see F9).

### F4 · Join

- Opening `/t/CODE` shows the picture thumbnail, host name and players inside, then a nickname field (1–16 characters) and **Join**.
- A remembered device skips straight to a one-tap "Join as Riya".
- Duplicate names in one table get a number added ("Riya 2").
- A full table shows "This table is full (8/8)". An expired one shows "This table has closed" with **Start your own**.
- **Done when:** from a cold link to on the board takes under 20 seconds on 4G.

### F5 · Game board

- A flat board drawn on a canvas with a slight perspective tilt and soft shadows, following the Figma game screen. It is not a true 3D table.
- Drag with mouse or one finger. Pinch or scroll to zoom. Two fingers or space-drag to pan.
- Snap feedback: a magnetic pull, a click sound, a small pulse, and a vibration on Android.
- Top bar: table name, code, timer, progress ("212 of 300 · 71%"), avatars, **Copy invite link**.
- Bottom tools: Peek, Edges, zoom controls, reactions, sound on/off.
- **Done when:** frame-rate targets in Performance are met; no piece ever appears in two places on two screens.

### F6 · Live presence

- Each player's cursor shows with their colour and a name tag. On phones the tag follows the dragged piece.
- Pieces being held get the holder's colour outline.
- Joins, leaves and snaps by others show as small toasts ("Riya snapped a piece"), at most 1 per second.
- **Done when:** other players' cursors move smoothly, never jumping more than 1 frame.

### F7 · Scoreboard

- A compact live leaderboard: desktop side panel, phone top strip.
- Updates within 300 ms of each snap. The leader gets a crown icon.

### F8 · Finish screen

- Appears for everyone together when the last piece snaps: a short celebration, the finished picture, total time, pieces, players, the full leaderboard with crown and the "Last piece" badge.
- Buttons: **Share the moment**, **Play again**, **New picture**. Play again and New picture are host only; other players see "Waiting for host".

### F9 · Share

- **Share the moment** opens a sheet with three formats: Story (1080×1920), Post (1080×1080) and Link.
- Story and Post are images generated on the server from the Figma share templates. They show the finished picture, time, piece count, crown holder, every player's score and the link.
- Phones open the native share sheet with the image attached. Desktop offers download and copy.
- **Copy result** copies the plain-text result with the coloured-square bar.
- Every result has a public page at `/r/SLUG` with a link-preview image (1200×630), so pasted links look good in WhatsApp, Discord and iMessage.
- **Done when:** an image is ready within 2 seconds of tapping; it looks right when posted to an Instagram Story, WhatsApp and Discord; it is tagged `?ref=share_<format>`.

### F10 · Play again

- The host restarts with the same picture and a new cut, or picks a new picture. Everyone stays at the table and scores reset.
- **Done when:** a new game starts within 3 seconds and nobody has to rejoin.

### Error and edge states (all features)

- **Lost connection:** "Reconnecting…" banner; the board freezes and resyncs on return.
- **Server rejects a drop:** the piece slides back.
- **Upload too large or wrong type:** a clear message.
- **Host leaves:** a toast names the new host.

## Puzzle generation

A puzzle is fully defined by three things: the image, the grid size and a seed number. Anyone holding those three draws exactly the same cut.

**Piece-count presets**

| Preset | Typical grid (3:2 photo) | Label in the picker | Phones |
| --- | --- | --- | --- |
| 12 | 4 × 3 | Warm-up | Yes |
| 24 | 6 × 4 | Quick | Yes |
| 48 | 8 × 6 | Short | Yes |
| 100 | 12 × 8 | Classic (default) | Yes |
| 150 | 15 × 10 | Classic+ | Yes |
| 300 | 21 × 14 | Long | Yes, with zoom |
| 500 | 27 × 19 | Long session | Warning shown |
| 1000 | 39 × 26 | Marathon | Warning shown |

**Fitting the grid to the photo**

- With aspect ratio `a = width / height` and target `N`: `cols = round(sqrt(N × a))` and `rows = max(2, round(N / cols))`.
- The real count is `cols × rows`, shown as "~300 → 21 × 14 = 294".
- Pieces are square in pixels. Leftover image width or height is trimmed equally from both sides (centre crop of at most one piece).

**The cut (classic shape only)**

- Every inside edge gets a tab or a blank, chosen at random. Outer edges are flat.
- Each tab varies slightly in position (±8% along the edge) and size (±10%), so pieces look hand-cut rather than identical.
- The tab curve is the same Bézier shape used in the Figma prototypes. It's defined once in a shared `puzzle-geometry` module that both the frontend and backend copy in.
- Randomness comes from a seeded generator (for example mulberry32). The table stores the seed, so the same seed always gives the same cut. That's needed later for the Daily Puzzle and races.

**Images**

- **Accepted:** JPG, PNG, WebP and HEIC (iPhone photos), up to 15 MB and at least 600 px on the short side.
- **Server processing (sharp):** fix rotation, strip all EXIF data (including location), resize to a 2400 px long edge, and save as WebP at about quality 82 (aim for under 600 KB). Also make a 512 px thumbnail for the lobby, link previews and share cards.
- **Storage:** Cloudflare R2 under unguessable keys. The client gets short-lived signed URLs, never a public bucket path.
- **Built-in pictures:** 12 striking illustrations and photos in 3 packs (Cozy places, Animals, Food), chosen to make people want to build one. Source them only from libraries whose licence allows free commercial use: Unsplash, Pexels, Pixabay, or public-domain museum collections such as the Met and Rijksmuseum open-access art. Record each image's source, author and licence in a credits file. Never take art from Pinterest or random search results.

## Real-time, performance and devices

The server owns the truth and the browser predicts. Your own moves feel instant, and everyone else's arrive within a fifth of a second.

**Sync model**

- The server is the single source of truth for piece positions, groups, holders and scores.
- The client moves a grabbed piece locally right away. It sends `move` updates at most 20 times a second and a final `drop`.
- The server checks each drop and broadcasts the result. Other clients smooth incoming positions over about 100 ms, so movement never looks jumpy.
- Ties are settled by the server's arrival order. If two players grab at once, the first to reach the server wins and the other gets `grab_denied`.

**Targets**

| Measure | Target |
| --- | --- |
| Own snap feedback | Instant (local), confirmed under 150 ms |
| Another player's snap visible to you | Under 200 ms at p95, same region |
| Frame rate, 300 pieces, mid laptop | 60 fps |
| Frame rate, 300 pieces, mid Android phone | 45 fps or better |
| Frame rate, 1000 pieces, mid laptop | 50 fps or better |
| First playable board, 300 pieces, 4G | Under 3 s |
| Reconnect and resync after a dropout | Under 2 s once the network is back |
| Tables per API instance (to load test) | 200 concurrent, 8 players each |

**Rendering:** use PixiJS (WebGL 2D) for the board, never one DOM element per piece. Each piece's image is a mask clipped from the one board texture. The slight tilt is a CSS perspective on the canvas container, so the visual tilt never affects the maths of where a piece is.

**Devices:** current and previous versions of Chrome, Safari (iOS 16+), Firefox and Edge. Mouse and touch. Phones in portrait and landscape. Touch targets at least 44 px, which means zooming in on 300+ piece boards.

**Game feel requirements:** a magnetic pull in the last few pixels before a snap, a soft click sound (default on, toggle in the toolbar), a lift shadow on grab, vibration on snap where supported, and no layout shift when toasts appear.

## Technical architecture

One GitHub repo (a monorepo) holds one modular monolith: a Next.js web app in `jigjam-web/` and an Express + Socket.IO API in `jigjam-api/`, each deployed from its own folder (Vercel and Railway "root directory"). The API's modules have clean boundaries, so any of them can become its own service later without a rewrite.

```
Browser (Next.js web app on Vercel) ──REST──▶ API (Express + Socket.IO on Railway/Fly.io)
        │                            ◀─WebSocket─▶   ├─ tables  (create and join)
        │                                            ├─ game    (live board state, decides every snap)
        └─events─▶ PostHog                           ├─ images  (resize and clean)
                                                     └─ results (share data)
                                                            │
                                               Postgres (Drizzle)   R2 storage (photos)
```

The game module is the heart of it: it holds every running board in memory and decides every snap. The other three modules are plain request-and-response code.

**Stack**

| Layer | Choice | Notes |
| --- | --- | --- |
| Web app | Next.js (App Router, TypeScript) | Landing, lobby, game and result pages |
| Board rendering | PixiJS | WebGL canvas, masks from one texture |
| Styling | Tailwind with CSS variables | Tokens copied from the Figma variables |
| Real-time | Socket.IO (client and server) | One room per table |
| API | Express + TypeScript | Routes → controllers → services → repositories |
| Validation | Zod | Every REST body and every socket event |
| Database | Postgres + Drizzle ORM | Docker locally |
| Images | sharp + Cloudflare R2 | Signed URLs only |
| Share images | @vercel/og (Satori) in Next.js | Story, Post and link-preview images |
| Analytics | PostHog | Anonymous, see Analytics |
| Errors | Sentry | Web and API |
| Hosting | Vercel (web) · Railway or Fly.io (API, needs long-lived WebSockets) · managed Postgres | Keep everything in one region near India, such as Mumbai or Singapore |

**Folders**

```
jigjam-web/
  src/app/            page.tsx (landing) · new/ (create) · t/[code]/ (lobby + game) · r/[slug]/ (result + og images)
  src/features/       create/ · lobby/ · game/ (board, pieces, cursors, scoreboard, toolbar, useTableSocket) · finish/ · share/
  src/components/ui/  design-system components from Figma
  src/lib/            api.ts · socket.ts · analytics.ts · deviceId.ts · puzzle-geometry/

jigjam-api/
  src/modules/tables/   routes · controller · service · repository · dto
  src/modules/game/     socket handlers · rules and scoring · live table state · snapshotting
  src/modules/images/   upload · processing · storage
  src/modules/results/  finished games · share data
  src/db/               Drizzle schema · migrations · client
  src/shared/           ApiError · ApiResponse · validation · rate limits · puzzle-geometry/
  src/jobs/             expire tables and delete photos
```

**Data model (Postgres)**

| Table | Key columns |
| --- | --- |
| `game_tables` | id, code (6 chars, unique), status (lobby · playing · finished · expired), host_player_id, host_key_hash, image_id, piece_target, cols, rows, seed, mode (default `classic`), settings (jsonb, includes chat on/off), created_at, started_at, finished_at, last_active_at |
| `players` | id, table_id, device_id, nickname, color, is_host, score, joined_at, left_at, removed |
| `images` | id, storage_key, thumb_key, width, height, source (upload · builtin), uploader_device_id, created_at, deleted_at |
| `snap_events` | id, table_id, player_id, piece_id, target (piece id or board), ms_since_start, created_at |
| `results` | table_id, slug, duration_ms, piece_count, leaderboard (jsonb), last_piece_player_id, thumb_key, created_at, expires_at |
| `game_state_snapshots` | table_id, state (jsonb), saved_at |

**Live state:** each running table lives in the API's memory: piece positions, groups, holders and scores. A snapshot is saved to Postgres every 10 seconds and on finish, so a restart loses at most 10 seconds. A single API instance runs every table in v1. To scale later, add the Redis adapter for Socket.IO and sticky sessions.

**REST endpoints**

| Method + path | Does |
| --- | --- |
| `POST /images` | Multipart upload → `{ imageId, thumbUrl, width, height }` |
| `GET /images/builtin` | The 12 built-in pictures |
| `POST /tables` | `{ imageId, pieceTarget }` → `{ code, hostKey }` |
| `GET /tables/:code` | Public preview: status, thumbnail, host name, player count |
| `GET /results/:slug` | Data for the result page and share images |

**Socket events**

| Client → server | Server → clients |
| --- | --- |
| `join { code, deviceId, nickname, hostKey? }` | `state { full snapshot }` to the joiner |
| `start` · `restart { newImageId? }` · `end` · `remove { playerId }` · `chat_toggle { enabled }` (host only) | `player_joined` · `player_left` · `host_changed` · `started` · `chat_toggled { enabled }` |
| `grab { pieceId }` | `grabbed { groupId, by }` or `grab_denied { heldBy }` |
| `move { groupId, x, y }` (at most 20 per second) | `moved { groupId, x, y, by }` |
| `drop { groupId, x, y }` | `released` or `snapped { groupId, into, by, score }` |
| `cursor { x, y }` (at most 15 per second) | `cursor { playerId, x, y }` |
| `react { emoji }` | `reacted { playerId, emoji }` |
| `chat { text }` | `chat { playerId, text, at }` |
| | `finished { resultSlug, leaderboard, durationMs }` |

Every incoming event is checked with Zod and rate-limited per connection. Coordinates are in board units, from 0 to cols × piece size, never screen pixels.

## Analytics

PostHog tracks every step from landing to sharing, using an anonymous ID per device. You'll see where people drop off without anyone logging in.

**Setup**

- PostHog JS in the web app, identified by the anonymous `deviceId`. No names, emails or photos are ever sent.
- Session replay is on, with all text inputs masked. Watch real sessions to spot confusion.
- The web app sends gameplay events, since it knows what the user saw. The API sends one server-side `game_finished` as the reliable count.
- Error tracking stays in Sentry, but `error_shown` is also logged so errors appear in funnels.

**Events**

| Event | Sent when | Key properties |
| --- | --- | --- |
| `landing_viewed` | Landing page loads | ref, device type |
| `create_started` | Start a table tapped | ref |
| `picture_chosen` | Upload done or built-in picked | source, file type, size (MB) |
| `table_created` | Open the table succeeds | piece target, real count, source |
| `invite_copied` / `invite_shared` | Copy or native share used | method |
| `join_viewed` | `/t/CODE` opens | ref, table status |
| `player_joined` | Join succeeds | is host, players now, returning device |
| `game_started` | Host taps Start | players, piece count |
| `game_progress` | Board reaches 25%, 50%, 75% | players now, minutes elapsed |
| `player_left` | A player leaves mid-game | progress %, own score, minutes in |
| `game_finished` | Last piece snaps | duration, players, piece count |
| `share_opened` | Share sheet opened | from (finish screen) |
| `share_completed` | Image or link shared, downloaded or copied | format, channel |
| `play_again` | Host restarts | same or new picture |
| `result_viewed` | Someone opens `/r/SLUG` | ref |
| `error_shown` | Any user-facing error | code |

Single snaps are not sent as events, because they would flood the data. Snap history lives in the database instead.

**Main funnel to watch:** landing → create started → table created → invite copied or shared → a second player joined → game started → game finished → share completed → play again.

**Growth tags:** every outgoing link carries `?ref=`.

- `invite_copy`, `invite_wa`, `invite_native` for invites
- `share_story`, `share_post`, `share_link`, `share_text` for shares
- `reel_<n>` for Instagram bio and Reel links

This shows which posts and channels bring new players, and how many players each host brings in. That second number decides whether the game grows on its own.

**Privacy notice:** a one-line notice in the footer and on the join screen links to a short privacy page. Check consent rules for EU visitors before marketing outside India.

## Privacy, safety and limits

There are no accounts. Tables are private to their link, and uploaded photos are deleted 24 hours after a table goes quiet.

**Identity**

- `deviceId` is a random UUID created on first visit and stored in localStorage. It is not tied to any person.
- `hostKey` is 32 random bytes, returned once when the table is created and kept in the host's browser. Only its hash is stored on the server.
- Every host action is checked on the server against the hash. Every game action is checked against the player's seat.

**Privacy**

- Tables are never listed publicly. Codes are 6 characters from a 30-letter alphabet with no 0, O, 1, I or L, which allows about 729 million codes.
- A table and its full-size photo are deleted 24 hours after its last activity.
- A finished game's result page keeps only the 512 px thumbnail, names, scores and time, for 30 days, so shared links keep working. Then it's deleted.
- EXIF data is stripped from every upload. Photos are served only through short-lived signed URLs.
- Analytics never receives photos, nicknames, chat or codes. Chat is capped at 200 characters and 1 message a second, runs through the same profanity filter as nicknames, and is deleted with the table.

**Limits**

| Limit | Value |
| --- | --- |
| Upload size | 15 MB, JPG, PNG, WebP or HEIC |
| Uploads per device | 10 per hour |
| Tables created per IP | 30 per day |
| Players per table | 8 |
| Nickname length | 1 to 16 characters, basic profanity filter |
| Chat message | 200 characters, 1 per second |
| Socket messages per connection | 60 per second, extra ones dropped |

**Safety**

- The host can remove a player, and that device can't rejoin the table.
- Every result page has a **Report** link that sends an email. Reported content is taken down by hand.
- There's no automatic image scanning in v1, because tables are link-only. Add it before any public or browsable feature ships.

## Design references

The [Figma file](https://www.figma.com/design/63MKHA4kAjcrOlkoycoRPk) already covers every v1 screen on desktop and mobile. V1 only trims features the designs show but this PRD defers.

| Screen | Figma frame | Changes for v1 |
| --- | --- | --- |
| Landing, desktop and mobile | Landing — Piecemeal · Mobile — Landing | Rename to Jigjam. Replace Game modes and Cuts with a piece-count strip plus a "Coming soon" line. |
| Create table | Lobby — Set the table · Mobile — Lobby | Drop the cut and mode steps. Show the 8 piece presets. Add the live grid count. |
| Lobby / waiting | Same frames, "Who's coming" card | Add Start and remove-player for the host. |
| Game board | Game — 3D Table · Mobile — Game | A flat board with a slight tilt in place of the true 3D table. Keep text chat (the host can turn it off) and 4 reactions. Tray filters become All and Edges. |
| Finish | Finish — Last piece · Mobile — Finish | Add the "Last piece" badge. |
| Share sheet | Mobile — Share sheet | As designed: Story, Post and Link tabs. |
| Share images | Share / Story — Co-op · Square post · Link preview · Plain-text | Ship these four. The Team Race story waits for Race mode. |
| In-context mockups | In context / … | Reference only, for checking how shares look in other apps. |

**Design tokens (Figma variables → CSS variables)**

- Backgrounds: paper `#F5EFE4`, paper-deep `#EDE3D0`, card `#FFFBF4`, felt `#3D5646`, felt-deep `#2F4537`, ink `#2A2723`.
- Text: ink `#2A2723`, soft `#6B645A`, on-dark `#FFF8EC`. Line: `#DCD0BC`.
- Brand and player colours: terracotta `#C65D3B`, sage `#7E9C7A`, blue `#6F93B0`, mustard `#E2A93B`, blush `#E59A93`. Add 3 more player colours before launch, because there are 8 seats.
- Type: Fraunces for headings, DM Sans for body and UI, Caveat for handwritten notes.
- Effects: tactile press shadow (0, 4, no blur, ink), held-piece lift shadow, card elevation.

## Approaches considered

Each major choice had two or three real options. V1 takes the simplest one that keeps the game familiar and fair.

| Decision | Options | Chosen | Why |
| --- | --- | --- | --- |
| Competition | Shared board, most snaps wins · Separate boards racing · Round-based party mode with power-ups | Shared board | Familiar with no new rules, keeps everyone on one table talking and grabbing, cheapest to build. The other two become later modes. |
| Login | No accounts · Host signs in with Clerk · Everyone signs in | No accounts | Any wall before play kills link-and-play. Analytics work without accounts, and an optional sign-in can come later. |
| Real-time | Own Socket.IO server that decides everything · Hosted real-time service (Liveblocks, PartyKit, Supabase Realtime) · Peer-to-peer sync | Own Socket.IO server | Only a server that decides snaps keeps scoring fair. It matches the chosen stack and is strong resume material. Hosted services are faster to start but weaker for trusted scoring. |
| Architecture | Modular monolith in one monorepo · Microservices | Modular monolith | One developer can run and debug it. Module boundaries keep a later split cheap. |
| Board rendering | PixiJS canvas · DOM/SVG elements · three.js true 3D | PixiJS | DOM struggles above about 300 pieces. True 3D makes dragging and phones much harder. PixiJS hits the frame-rate targets, and a tilt gives most of the 3D feel. |
| Piece rotation | Off · On | Off | Closer to how people expect online jigsaws to work, and simpler on phones. Can become a table setting later. |

## Milestones and launch

Six milestones, each ending with a check it must pass. Rough estimate: 6 to 8 weeks part-time. The landing page is built first (requested by Dhruv) so the marketing Reels have something real to show; the multiplayer board comes right after.

1. **M0 · Foundations (about 3 days).** The monorepo with both apps, TypeScript, lint, GitHub Actions, Postgres in Docker, Drizzle migrations, Sentry, PostHog, and dev and prod environments.
   - Gate: a pull request gets a preview link and a passing check.
2. **M1 · Solo board (about 1.5 weeks).** Puzzle geometry from a seed, PixiJS rendering, drag, snap, groups, zoom and pan, sounds, all on one device.
   - Gate: 300 pieces at 60 fps on a laptop and 45 fps on a mid Android phone; the same seed gives the same cut on every device.
3. **M2 · Multiplayer core (about 2 weeks).** Tables, join, presence and cursors, grab, move and drop through the server, scoring, host role, reconnect, snapshots, chat.
   - Gate: 4 real devices on different networks play a 100-piece game to the end with no piece in two places and matching scores.
4. **M3 · Create, lobby and finish (about 1 week).** Landing, upload and image pipeline, built-in pictures, piece picker with preview, lobby, finish screen, play again.
   - Gate: a new person goes from landing to a finished game without help.
5. **M4 · Share and analytics (about 1 week).** Result page, link-preview image, Story and Post images, native share, copy result, ref tags, every analytics event.
   - Gate: a shared Story, WhatsApp message and Discord link all look like the Figma templates, and the funnel fills in PostHog.
6. **M5 · Polish and soft launch (about 1 week).** Error states, load test (200 tables), privacy page, report link, expiry job. Then play with 5 friend groups and fix what they hit.
   - Gate: 5 groups finish a game, and the most common drop-off point is understood.

**Launch plan**

- **During the build:** 2 or 3 "building a multiplayer jigsaw" Reels showing the board, the name tags and the snap feel, ending with a waitlist or "coming soon".
- **Launch day:** a launch Reel of a real friend group playing, plus a link in bio tagged `reel_launch`. Ask every soft-launch group to post their Story card.
- **Week 1 after:** daily check of the funnel and replays. Fix the biggest drop-off first, then post a "you asked, we built" Reel.

## After v1

Everything on this list can be added without a rewrite, because v1 already includes the foundation it needs. Order it by what the analytics show players want.

| Later feature | v1 foundation it builds on |
| --- | --- |
| Timelapse replay video for Reels | `snap_events` log of every snap with time and player |
| End-of-game awards (Biggest Thief, Clutch, Edge Lord) | `snap_events` plus grab and deny counts |
| Team Race (separate boards) | `mode` and `settings` on each table, seeded cuts |
| Daily Puzzle with a Wordle-style result | Seeded cuts, so everyone gets the identical puzzle, plus the plain-text share |
| Party mode: rounds, Guess It, power-ups | A server that decides everything, plus `mode` |
| Optional sign-in, saved friend groups, rivalry stats | Anonymous `deviceId`, merged into an account after sign-in |
| More cuts (Wobbly, Honeycomb, Whimsy, Ribbons) and piece rotation | Shared `puzzle-geometry` module and table settings |
| True 3D table | Board coordinates kept separate from rendering |
| Discord Activity (play inside a voice channel) | Web app with no login, the same game server |
| More games in the collection | Separate `game` module that becomes its own server |

## Decisions, calls to check, open questions

**Decided by Dhruv**

- Keep v1 simple and familiar: one mode on a shared board, with competition that comes from playing.
- The name is Jigjam. English only at launch.
- No login of any kind in v1.
- More piece-count options than 3.
- Text chat is included, and the host can turn it off.
- No background music. Sound effects only, with a mute toggle.
- Built-in pictures come from free-licence libraries.
- Analytics from day one, including where players quit.
- Stack: Next.js + Express + Socket.IO + Postgres with Drizzle, in one monorepo (`jigjam-web/` + `jigjam-api/`), with the routes → controllers → services → repositories layers.
- Design follows the existing Figma file. Market through Instagram Reels.

**Calls made during planning (change any of these)**

- Scoring is 1 point per snap. The last piece gets a badge, not bonus points.
- No piece rotation: every piece starts upright, so you only work out where it goes, not which way it faces.
- 8 players per table. Held pieces auto-release after 10 seconds idle.
- Piece presets 12 to 1000, default 100. 500 and 1000 carry a desktop warning.
- PixiJS for the board, PostHog for analytics, Railway or Fly.io for the API, R2 for images.
- Photos are deleted 24 hours after a table goes quiet. Result pages keep a thumbnail for 30 days.
- The success targets in Goals are first guesses.

**Open questions**

- [ ] Domain and handle: is `jigjam.gg` (placeholder) or another Jigjam domain available, and the Instagram handle?
- [ ] Should anyone be able to host 500 and 1000 piece tables from a phone, or only from desktop?
