import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Solar in Hathras | Free Site Visit | Bushnell Technik",
  description:
    "Get rooftop solar installed in Hathras by Bushnell Technik. PM Surya Ghar subsidy up to ₹1,08,000. Free site visit. 500+ installations across UP. Call now.",
  openGraph: {
    title: "Rooftop Solar in Hathras | Bushnell Technik",
    description:
      "Get rooftop solar installed in Hathras by Bushnell Technik. PM Surya Ghar subsidy up to ₹1,08,000. Free site visit. 500+ installations across UP.",
    url: "https://bushnellrenewables.com/hathras",
    siteName: "Bushnell Technik LLP",
    locale: "en_IN",
    type: "website",
  },
};

export default function HathrasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
