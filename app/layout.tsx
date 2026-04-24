import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", weight: ["400", "500", "600", "700"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://velourahouse.co.id"),
  title: { default: "Veloura House | Artisan Cafe & Reserve Brew Bar in Jakarta", template: "%s | Veloura House" },
  description: "Veloura House is a high-end modern cafe in Senopati, Jakarta, serving slow-roasted Indonesian coffee, candlelit jazz evenings, chef-led brunch, and elegant reservations.",
  keywords: ["Jakarta artisan cafe", "Senopati cafe", "specialty coffee", "reserve brew bar", "luxury cafe", "brunch Jakarta"],
  authors: [{ name: "Veloura House" }],
  creator: "Veloura House",
  openGraph: {
    type: "website",
    locale: "en_ID",
    url: "https://velourahouse.co.id",
    siteName: "Veloura House",
    title: "Veloura House | Artisan Cafe & Reserve Brew Bar",
    description: "Slow-roasted coffee, candlelit corners, live jazz, and intimate brunch in the heart of Senopati.",
    images: [{ url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80", width: 1200, height: 630, alt: "Veloura House warm cafe interior" }]
  },
  twitter: { card: "summary_large_image", title: "Veloura House", description: "Jakarta's warmest artisan cafe and reserve brew bar.", images: ["https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"] },
  robots: { index: true, follow: true }
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FBF7EF" }, { media: "(prefers-color-scheme: dark)", color: "#24150F" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${cormorant.variable} ${inter.variable} font-sans`}><ThemeProvider>{children}</ThemeProvider></body></html>;
}
