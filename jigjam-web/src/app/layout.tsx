import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/dm-sans/opsz.css";
import "@fontsource/caveat/700.css";
import "./globals.css";

const description =
  "Turn any photo into a jigsaw, send one link, and build it with friends on a 3D table that feels like the real thing. No downloads, no accounts.";

export const metadata: Metadata = {
  title: "Jigjam — jigsaw puzzles with friends",
  description,
  openGraph: {
    title: "Jigjam — jigsaw puzzles with friends",
    description,
    siteName: "Jigjam",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5efe4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
