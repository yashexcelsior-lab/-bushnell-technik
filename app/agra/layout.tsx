import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Solar in Agra | Free Site Visit | Bushnell Technik LLP",
  description:
    "Get rooftop solar in Agra with up to ₹78,000 govt subsidy. Free site visit, free design, end-to-end installation. UPNEDA & PM Surya Ghar registered.",
};

export default function AgraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
