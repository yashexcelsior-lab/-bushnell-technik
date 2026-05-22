import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
