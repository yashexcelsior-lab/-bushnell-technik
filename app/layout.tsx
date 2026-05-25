import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Solar EPC Company in UP | Bushnell Technik LLP",
  description:
    "Bushnell Technik LLP is a UPNEDA & PM Surya Ghar registered Solar EPC company offering end-to-end residential, commercial, and ground-mounted solar installations across Uttar Pradesh.",
  keywords:
    "solar EPC company Uttar Pradesh, solar installation Agra, solar installation Aligarh, UPNEDA registered solar, PM Surya Ghar subsidy, rooftop solar UP, Bushnell Technik",
  icons: {
    icon: "/bushnell-logo-clean.png",
    shortcut: "/bushnell-logo-clean.png",
    apple: "/bushnell-logo-clean.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
