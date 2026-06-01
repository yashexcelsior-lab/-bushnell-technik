import type { Metadata } from "next";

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
  return <>{children}</>;
}
