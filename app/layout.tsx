import type { Metadata, Viewport } from "next";
import Providers from "./components/Providers";
import "./globals.css";
import { buildPageMetadata } from "@/lib/seo";

const homeMeta = buildPageMetadata("en", "home");

export const metadata: Metadata = {
  metadataBase: new URL("https://promptix.app"),
  ...homeMeta,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#ffffff" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
