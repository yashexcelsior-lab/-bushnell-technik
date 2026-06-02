import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Booking Confirmed | Bushnell Technik LLP",
  description:
    "Your free site visit has been booked. Our Agra team will call you within 2 hours.",
  robots: { index: false, follow: false },
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="w-full border-b border-gray-100 py-4 px-6">
        <Link href="/">
          <Image
            src="/bushnell-logo-clean.png"
            alt="Bushnell Technik LLP"
            width={140}
            height={40}
            style={{ width: 'auto', height: 'auto' }}
          />
        </Link>
      </header>
      {children}
      <footer className="text-center text-sm text-gray-400 py-6 border-t border-gray-100">
        © 2026 Bushnell Technik LLP. All Rights Reserved.
      </footer>
    </>
  );
}
