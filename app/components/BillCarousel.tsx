"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [
  {
    src: "/bill-comparison.webp",
    alt: "Electricity bill before and after solar",
  },
  {
    src: "/bill-comparison-1.webp",
    alt: "Electricity bill before and after solar — second customer",
  },
];

interface BillCarouselProps {
  city: string;
}

export default function BillCarousel({ city }: BillCarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#F8F9FA] py-16 px-6">
      <h2 className="text-3xl font-bold text-gray-900 text-center">
        Real Results From {city} Families
      </h2>
      <p className="text-gray-600 text-center mt-3 max-w-2xl mx-auto">
        Real customer bills. Real savings. Our installations consistently
        deliver 90%+ reduction in monthly electricity bills.
      </p>
      <div className="max-w-[900px] mx-auto mt-8 relative w-full">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`transition-opacity duration-700 ${i === 0 ? 'relative' : 'absolute inset-0'}`}
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={`${slide.alt} in ${city}`}
              width={900}
              height={500}
              className="rounded-xl shadow-lg w-full h-auto"
              style={{ height: 'auto' }}
              priority={i === 0}
            />
          </div>
        ))}
      </div>
      <div className="text-center mt-6">
        <span className="bg-green-100 text-green-800 font-semibold px-6 py-2 rounded-full inline-block">
          92% Bill Reduction — Verified {city} Customer
        </span>
      </div>
      <div className="text-center mt-8">
        <a
          href="#lead-form"
          className="bg-[#1B5E20] text-white px-8 py-4 rounded-lg inline-block hover:bg-green-900 transition-colors font-semibold"
        >
          Book Free Site Visit →
        </a>
      </div>
    </section>
  );
}
