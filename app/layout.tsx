import type { Metadata } from "next";
import localFont from "next/font/local";
import { ListProvider } from "@/components/ListProvider";
import "./globals.css";

// Fonts are self-hosted from ./fonts (Silkscreen + Barlow Condensed, both OFL-licensed)
const silkscreen = localFont({
  variable: "--font-silkscreen",
  src: [
    { path: "./fonts/silkscreen-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/silkscreen-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

const barlow = localFont({
  variable: "--font-barlow",
  src: [
    { path: "./fonts/barlow-condensed-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/barlow-condensed-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/barlow-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "GameCom",
  description: "Search for games, build your list and get recommendations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink">
        <ListProvider>{children}</ListProvider>
      </body>
    </html>
  );
}
