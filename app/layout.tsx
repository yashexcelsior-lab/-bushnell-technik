import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Solar EPC Company in UP | Bushnell Technik LLP",
  description:
    "Bushnell Technik LLP is a UPNEDA & PM Surya Ghar registered Solar EPC company offering end-to-end residential, commercial, and ground-mounted solar installations across Uttar Pradesh.",
  keywords:
    "solar EPC company Uttar Pradesh, solar installation Agra, solar installation Aligarh, UPNEDA registered solar, PM Surya Ghar subsidy, rooftop solar UP, Bushnell Technik",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="google-site-verification" content="vZCk7CJZ35HKnOXbyiWgHM317wSfGUFRAiUMWcrd-O0" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZWP83CCBE2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZWP83CCBE2');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning className="font-sans antialiased flex flex-col min-h-dvh">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
