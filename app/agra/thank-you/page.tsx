"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const source = searchParams.get("source") || "unknown";

  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "thank_you_page_view", {
        event_category: "Conversion",
        event_label: source,
        value: 1,
      });
    }
  }, [source]);

  return null;
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-16">
      <Suspense fallback={null}>
        <ThankYouContent />
      </Suspense>

      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
        <svg
          className="w-10 h-10 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mt-6 text-center">
        Booking Confirmed!
      </h1>

      <p className="text-gray-600 text-center mt-3 max-w-md">
        Our Agra team will call you within 2 hours to schedule your free site
        visit.
      </p>

      <div className="bg-gray-50 rounded-xl p-6 mt-8 max-w-md w-full">
        <p className="font-semibold text-gray-900 mb-4">What happens next?</p>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">📞</span>
            <p className="text-gray-600 text-sm">
              Our team will call you within 2 hours
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xl">🏠</span>
            <p className="text-gray-600 text-sm">
              We visit your home for free — no cost, no obligation
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xl">📋</span>
            <p className="text-gray-600 text-sm">
              You receive a custom quote with exact savings and subsidy details
            </p>
          </div>
        </div>
      </div>

      <p className="text-gray-500 text-sm mt-8">
        Want to confirm your booking now?
      </p>

      <a
        href="https://wa.me/919274550476?text=Hi%2C%20I%20just%20submitted%20a%20form%20on%20your%20website%20and%20wanted%20to%20confirm%20my%20free%20site%20visit%20booking."
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 bg-[#25D366] text-white font-semibold px-8 py-3 rounded-lg flex items-center gap-2 hover:bg-green-500 transition"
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

      <Link href="/" className="text-[#1B5E20] text-sm mt-6 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}
