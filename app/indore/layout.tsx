import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Solar in Indore | Free Site Visit | Bushnell Technik",
  description:
    "Get rooftop solar installed in Indore by Bushnell Technik. PM Surya Ghar subsidy up to ₹1,08,000. Free site visit. 500+ installations across MP. Call now.",
  openGraph: {
    title: "Rooftop Solar in Indore | Bushnell Technik",
    description:
      "Get rooftop solar installed in Indore by Bushnell Technik. PM Surya Ghar subsidy up to ₹1,08,000. Free site visit. 500+ installations across MP.",
    url: "https://bushnellrenewables.com/indore",
    siteName: "Bushnell Technik LLP",
    locale: "en_IN",
    type: "website",
  },
};

export default function IndoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
