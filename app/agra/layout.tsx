import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Solar in Agra | Free Site Visit | Bushnell Technik LLP",
  description:
    "Get rooftop solar in Agra with subsidy support up to ₹1,08,000 for eligible customers. Free site visit, free design, end-to-end installation. UPNEDA & PM Surya Ghar registered.",
};

export default function AgraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
