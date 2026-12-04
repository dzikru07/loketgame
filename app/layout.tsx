import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "LoketGame — Enter the Gameverse",
  description: "Jelajahi dunia game, baca panduan bermain, temukan kanal download, dan gunakan terminal top-up demo LoketGame.",
  applicationName: "LoketGame Gameverse",
  keywords: ["LoketGame", "game portal", "top up game", "game guide", "game download", "Mobile Legends", "Free Fire", "PUBG Mobile"],
  icons: {
    icon: "/brand/loketgame-mark.png",
    shortcut: "/brand/icon.png",
    apple: "/brand/icon.png",
  },
  openGraph: {
    title: "LoketGame — Enter the Gameverse",
    description: "Discover worlds, learn the game, and prepare your next adventure.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060b17",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <Script id="loketgame-theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{
          __html: `try{var savedTheme=localStorage.getItem("loketgame_theme_v4");if(savedTheme==="light"||savedTheme==="dark"){document.documentElement.dataset.theme=savedTheme;}}catch(e){}`
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
