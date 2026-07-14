import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Solar in Dehradun | Free Site Visit | Bushnell Technik",
  description:
    "Get rooftop solar installed in Dehradun by Bushnell Technik. PM Surya Ghar subsidy up to ₹85,800. Free site visit. 500+ installations across Uttarakhand. Call now.",
  openGraph: {
    title: "Rooftop Solar in Dehradun | Bushnell Technik",
    description:
      "Get rooftop solar installed in Dehradun by Bushnell Technik. PM Surya Ghar subsidy up to ₹85,800. Free site visit. 500+ installations across Uttarakhand.",
    url: "https://bushnellrenewables.com/dehradun",
    siteName: "Bushnell Technik LLP",
    locale: "en_IN",
    type: "website",
  },
};

export default function DehradunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
