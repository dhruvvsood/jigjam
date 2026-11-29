// Every word on the landing page lives here (source: Figma copy deck + docs/PRD.md).
import { assets } from "./assets";

export const landing = {
  nav: {
    links: [
      { label: "How it works", href: "#how" },
      { label: "Game modes", href: "#modes" },
      { label: "Cuts & sizes", href: "#sizes" },
      { label: "FAQ", href: "#faq" },
    ],
    join: "Join with a code",
    start: "Start a table",
  },
  hero: {
    eyebrow: "Multiplayer jigsaw · free · no sign-up",
    titleLead: "Pull up a chair.",
    titleAccent: "The puzzle’s already on the table.",
    sub: "Turn any photo into a jigsaw, send one link, and build it with friends on a 3D table that feels like the real thing. No downloads, no accounts — just pieces and people.",
    subMobile: "Turn any photo into a jigsaw, send one link, and build it with friends on a 3D table. No downloads, no accounts.",
    primary: "Start a table",
    secondary: "Join with a code",
    reassurance: "Free for up to 8 players · Works in any browser",
    reassuranceMobile: "Free for up to 8 · any browser",
    imageAlt:
      "A jigsaw of a mountain valley on a green felt table, half finished. Name tags show Riya, Kabir, Aanya and You each holding a piece.",
  },
  madeFor: {
    label: "Made for",
    items: ["Discord game nights", "Long-distance dates", "Family video calls", "Team socials", "Rainy Sundays"],
  },
  steps: {
    eyebrow: "how it works",
    title: "From photo to party in under a minute.",
    items: [
      {
        n: "01",
        title: "Pick a picture",
        body: "Upload a trip photo, your dog, the group chat’s worst selfie — or grab one from our illustrated packs.",
        bodyMobile: "Trip photo, your dog, the group chat’s worst selfie — or an illustrated pack.",
        color: "mustard",
        art: assets.stepPick,
        alt: "A trip photo being dropped onto a yellow card.",
      },
      {
        n: "02",
        title: "Send the link",
        body: "One link. No sign-ups. Drop it in Discord, WhatsApp or wherever your people are.",
        bodyMobile: "No sign-ups. Drop it in Discord, WhatsApp or wherever your people are.",
        color: "blue",
        art: assets.stepLink,
        alt: "An invite link with a Copy button, pasted into a #game-night chat.",
      },
      {
        n: "03",
        title: "Build it together",
        body: "Everyone plays at once. Grab, rotate, snap. Cheer when the last piece clicks in.",
        bodyMobile: "Everyone plays at once. Grab, rotate, snap.",
        color: "blush",
        art: assets.stepBuild,
        alt: "Two puzzle pieces with Kabir’s and Aanya’s cursors on them.",
      },
    ],
  },
  live: {
    eyebrow: "multiplayer, but cozy",
    title: "See every hand on the table.",
    sub: "Each player gets a colour and a name tag. When Kabir lifts a piece, you see it rise with his name on it — so nobody fights over the same edge piece. (Okay, fewer people.)",
    subMobile: "Every player gets a colour and a name tag, so you always know who’s holding which piece.",
    bullets: [
      { text: "Live cursors with name tags", icon: assets.bulletPiece.mustard },
      { text: "A glow on every claimed piece", icon: assets.bulletPiece.blue },
      { text: "Ping a spot to say “this goes here”", icon: assets.bulletPiece.blush },
      { text: "Emoji that float across the table", icon: assets.bulletPiece.sage },
    ],
    imageAlt:
      "A puzzle board with a few gaps. Riya and Kabir hold pieces outlined in their colours; Aanya pings a spot saying “this goes here!”.",
  },
  table3d: {
    eyebrow: "feels like the real thing",
    title: "Pieces you can almost pick up.",
    sub: "Tilt the table, zoom into the sky, flip a piece to check its edges. Pieces cast real shadows, lift when you grab them, and land with a very satisfying click.",
    controls: ["Drag to tilt", "Scroll to zoom", "R to rotate", "Space to peek"],
    imageAlt: "Five puzzle pieces floating at different angles, casting soft shadows.",
  },
  modes: {
    eyebrow: "game modes",
    title: "Seven ways to play. Zero ways to get bored.",
    sub: "Start cozy, end competitive. Switch modes between rounds without leaving the table.",
    titleMobile: "Seven ways to play.",
    items: [
      { title: "Cozy Co-op", body: "One puzzle, no clock, snacks encouraged.", tag: "2–8 players", icon: assets.modeIcons.coffee, soon: false },
      { title: "Team Race", body: "Two teams, identical puzzles. First to the final piece keeps the bragging rights.", tag: "Teams", icon: assets.modeIcons.flag, soon: true },
      { title: "Beat the Clock", body: "Finish before the sand runs out. Every snap buys you 3 seconds.", tag: "Timed", icon: assets.modeIcons.hourglass, soon: true },
      { title: "Mystery Box", body: "No reference picture. You find out what you’re building as you build it.", tag: "Hard", icon: assets.modeIcons.gift, soon: true },
      { title: "Memory Lane", body: "Upload a set of photos. Each finished puzzle unlocks the next. Made for birthdays and anniversaries.", tag: "Your photos", icon: assets.modeIcons.images, soon: true },
      { title: "Chaos Table", body: "Pieces spin, shuffle and swap every minute. For friends who like a little mayhem.", tag: "Party", icon: assets.modeIcons.shuffle, soon: true },
      { title: "Daily Puzzle", body: "One new puzzle a day, same for everyone. Compare times with the world.", tag: "Solo or group", icon: assets.modeIcons.calendar, soon: true },
    ],
    idea: { title: "Got a mode idea?", body: "Pitch it in our Discord. The best ones ship." },
  },
  cuts: {
    eyebrow: "make it yours",
    title: "Cut it your way.",
    sub: "Same picture, totally different game. Pick how the pieces are shaped and how long you want the night to last.",
    items: [
      { title: "Classic", body: "The one you grew up with.", color: "mustard", art: assets.cuts.classic, isDefault: true },
      { title: "Wobbly", body: "Hand-cut feel. No two alike.", color: "blush", art: assets.cuts.wobbly, isDefault: false },
      { title: "Honeycomb", body: "Six sides, zero straight edges.", color: "blue", art: assets.cuts.honeycomb, isDefault: false },
      { title: "Whimsy", body: "Stars, hearts and leaves hiding in the mix.", color: "sage", art: assets.cuts.whimsy, isDefault: false },
      { title: "Ribbons", body: "Long wavy strips. Deceptively tricky.", color: "terracotta", art: assets.cuts.ribbons, isDefault: false },
    ],
  },
  sizes: {
    label: "How long have you got?",
    items: [
      { name: "Warm-up", count: 12 },
      { name: "Quick", count: 24 },
      { name: "Short", count: 48 },
      { name: "Classic", count: 100 },
      { name: "Classic+", count: 150 },
      { name: "Long", count: 300 },
      { name: "Long session", count: 500 },
      { name: "Marathon", count: 1000 },
    ],
    defaultCount: 100,
  },
  useCases: {
    eyebrow: "who it’s for",
    title: "Made for the moments in between.",
    items: [
      { title: "Discord game night", body: "Between rounds of Skribbl, before someone suggests Among Us again.", icon: assets.casePiece.blue },
      { title: "Long-distance dates", body: "Rebuild your trip photo together, one piece at a time, from two time zones.", icon: assets.casePiece.blush },
      { title: "Family calls", body: "Grandma finds the edges. The kids find the sky. Everyone finds something.", icon: assets.casePiece.mustard },
      { title: "Team socials", body: "The icebreaker nobody groans at.", icon: assets.casePiece.sage },
    ],
  },
  faq: {
    eyebrow: "questions",
    title: "Good questions, short answers.",
    items: [
      { q: "Is it really free?", a: "Yes. Up to 8 players per table, unlimited puzzles." },
      { q: "Do my friends need an account?", a: "Nope. They tap the link, type a name, and they’re in." },
      { q: "Are my photos private?", a: "Your photo lives only on your table and is deleted when the table closes, unless you save it." },
      { q: "Does it work on phones?", a: "Yes. Desktop gets the full 3D table; phones get a simplified, thumb-friendly view." },
      { q: "How many people can play?", a: "2 to 8 per table. Team Race runs two teams of up to 4." },
      { q: "Can I play solo?", a: "Of course. Start a table, skip the invite, and enjoy the quiet." },
    ],
  },
  finalCta: {
    title: "The table’s set. Who are you calling?",
    button: "Start a table — it’s free",
    link: "or play today’s Daily Puzzle solo →",
  },
  footer: {
    line: "The first game on a growing shelf of tiny, link-to-play games. More coming soon.",
    lineMobile: "Tiny, link-to-play games. More coming soon.",
    links: ["Discord", "Daily Puzzle", "Privacy", "© 2026"],
  },
} as const;

export type Landing = typeof landing;
