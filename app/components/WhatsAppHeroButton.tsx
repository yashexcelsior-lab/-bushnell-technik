"use client";

import Image from "next/image";

const WHATSAPP_URL =
  "https://wa.me/919274550476?text=Hi%2C%20I%20want%20to%20know%20more%20about%20rooftop%20solar%20for%20my%20home.";

export default function WhatsAppHeroButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Bushnell Technik on WhatsApp"
      className="border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-base flex items-center gap-2"
      onClick={() => {
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "whatsapp_click", {
            event_category: "Lead",
            event_label: "home-hero",
            value: 1,
          });
        }
      }}
    >
      <Image
        src="/whatsapp.svg"
        alt="WhatsApp"
        width={20}
        height={20}
        className="invert"
      />
      WhatsApp Us Now
    </a>
  );
}
