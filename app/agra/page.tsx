"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import LeadForm from "../components/LeadForm";
import Footer from "../components/Footer";
import { MessageCircle, ChevronRight, ShieldCheck, Sun, Zap, IndianRupee, MapPin, Clock } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919274550476?text=Hi%2C%20I%20want%20to%20know%20more%20about%20rooftop%20solar%20for%20my%20home.";
const CALL_TEL = "tel:+919274550476";

const testimonials = [
  {
    name: "Rajendra Singh Chahar",
    address: "126 Golden City Semri Road Agra",
    quote:
      "Our electricity bill dropped from ₹3,148 to just ₹260 after Bushnell Technik installed our solar system. The entire process from site visit to subsidy was handled by their team. Highly recommended.",
  },
  {
    name: "Hansa Vati",
    address: "B-22 Sainik Vihar Devri Road Agra",
    quote:
      "Very professional team. They visited our home, explained everything clearly, and completed the installation in just 2 days. The government subsidy was processed without any hassle.",
  },
  {
    name: "Narendra Singh",
    address: "Narayan Enclave Semri Agra",
    quote:
      "I was skeptical at first but Bushnell Technik's team gave me full confidence. Our rooftop solar is working perfectly and we are saving over ₹2,500 every month on electricity.",
  },
  {
    name: "Manjula Sharma",
    address: "Plot 63 Golden City Semri Road Agra",
    quote:
      "Best decision we made for our home. The subsidy amount was disbursed directly and the system has been running smoothly since installation. Thank you Bushnell Technik.",
  },
];

const steps = [
  {
    title: "Free Site Visit",
    description:
      "Our Agra team visits your home, checks your roof and electricity bill at zero cost.",
  },
  {
    title: "Custom Design & Quote",
    description:
      "We design your solar system and share a detailed quote with exact savings and subsidy details.",
  },
  {
    title: "Installation in 2–3 Days",
    description:
      "Our certified team installs your system quickly with zero damage to your roof.",
  },
  {
    title: "Subsidy & Net Metering",
    description:
      "We handle all government paperwork, subsidy disbursement and net metering registration.",
  },
];

export default function AgraPage() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  const trackEvent = (eventName: string, label: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, {
        event_category: 'Engagement',
        event_label: label,
        value: 1
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );

      if (scrollPercent >= 25 && !(window as any).scroll25) {
        (window as any).scroll25 = true;
        trackEvent('scroll_depth', '25_percent');
      }
      if (scrollPercent >= 50 && !(window as any).scroll50) {
        (window as any).scroll50 = true;
        trackEvent('scroll_depth', '50_percent');
      }
      if (scrollPercent >= 75 && !(window as any).scroll75) {
        (window as any).scroll75 = true;
        trackEvent('scroll_depth', '75_percent');
      }
      if (scrollPercent >= 90 && !(window as any).scroll90) {
        (window as any).scroll90 = true;
        trackEvent('scroll_depth', '90_percent');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="pb-16 md:pb-0">
      {/* Logo-only top bar */}
      <header className="sticky top-0 z-50 bg-white py-4 px-6 border-b border-gray-100 shadow-sm flex items-center justify-between">
        <Image
          src="/bushnell-logo-clean.png"
          alt="Bushnell Technik LLP"
          width={140}
          height={50}
          className="object-contain"
          style={{ height: 'auto' }}
        />
        <div className="flex items-center gap-3">
          <a
            href="#lead-form"
            className="hidden sm:block bg-[#1B5E20] text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-900 transition"
          >
            Book Free Site Visit →
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'agra-landing')}
            className="bg-[#25D366] text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-500 transition"
          >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="inline mr-2" />WhatsApp
          </a>
        </div>
      </header>

      {/* ── SECTION 2: Hero ── */}
      <section className="min-h-[85dvh] relative overflow-hidden flex items-center">
        <Image
          src="/agra-hero.webp"
          alt="Rooftop solar installation in Agra"
          fill
          style={{ objectFit: "cover" }}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col justify-center pl-6 md:pl-20 py-20 max-w-4xl">
          <span className="bg-white/20 text-white text-sm px-4 py-1 rounded-full backdrop-blur-sm inline-block mb-4 w-fit">
            🏛️ UPNEDA &amp; PM Surya Ghar Registered
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black leading-tight max-w-3xl">
            Cut Your Electricity Bill by 90% with Rooftop Solar in Agra
          </h1>
          <p className="text-white/85 text-lg md:text-xl mt-4 max-w-xl">
            Get up to ₹1,08,000 government subsidy. Free site visit. Installation
            in 2–3 days. Trusted by 100+ Agra families.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#lead-form"
              className="w-44 px-6 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 bg-white text-[#1B5E20] hover:bg-white/90 transition"
            >
              Book Free Site Visit →
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', 'agra-landing')}
              className="w-44 px-6 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-green-500 transition"
            >
              <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="invert" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Trust Bar ── */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto px-6 text-center">
          {[
            { Icon: ShieldCheck, label: "UPNEDA Registered EPC", sub: "Uttar Pradesh certified" },
            { Icon: Sun, label: "PM Surya Ghar Empanelled", sub: "Central govt. partner" },
            { Icon: Zap, label: "800 kW+ Residential Projects", sub: "GPS-verified installs" },
            { Icon: IndianRupee, label: "Upto ₹1,08,000 Subsidy", sub: "For eligible homes" },
          ].map(({ Icon, label, sub }) => (
            <div key={label}>
              <div className="w-12 h-12 rounded-full bg-[#dcfce7] flex items-center justify-center mb-3 mx-auto">
                <Icon className="w-6 h-6 text-[#1B5E20]" />
              </div>
              <p className="font-bold text-gray-900 text-sm mt-2">{label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 4: Bill Savings Proof ── */}
      <section className="bg-[#F8F9FA] py-16 px-6">
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Real Results From Agra Families
        </h2>
        <p className="text-gray-600 text-center mt-3 max-w-2xl mx-auto">
          Same customer. Same home. Bill dropped from ₹3,148 to ₹260 after
          going solar with Bushnell Technik.
        </p>
        <div className="max-w-[900px] mx-auto mt-8 relative w-full">
          <Image
            src="/bill-comparison.webp"
            alt="Electricity bill before and after solar in Agra"
            width={900}
            height={500}
            className="rounded-xl shadow-lg w-full h-auto"
            style={{ height: 'auto' }}
          />
        </div>
        <div className="text-center mt-6">
          <span className="bg-green-100 text-green-800 font-semibold px-6 py-2 rounded-full inline-block">
            92% Bill Reduction — Verified Agra Customer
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

      {/* ── SECTION 5: Lead Form ── */}
      <section id="lead-form" className="bg-[#1A1A1A] py-16 px-6">
        <h2 className="text-white text-3xl font-bold text-center">
          Book Your Free Solar Site Visit
        </h2>
        <p className="text-white/70 text-center mt-2">
          Our Agra team will visit your home within 24 hours. No cost. No
          obligation.
        </p>
        <div className="bg-dark rounded-2xl max-w-xl mx-auto mt-10 p-8">
          <LeadForm source="agra-landing" />
        </div>
      </section>

      {/* ── SECTION 6: How It Works ── */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Simple 4 Step Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 max-w-5xl mx-auto mt-12 items-start">
          {steps.map((step, i) => (
            <React.Fragment key={step.title}>
              <div className="text-center col-span-1">
                <a href="#lead-form">
                  <div className="w-12 h-12 rounded-full bg-[#1B5E20] text-white flex items-center justify-center font-bold text-xl mx-auto mb-4 hover:bg-green-900 transition-colors">
                    {i + 1}
                  </div>
                </a>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center text-[#1B5E20] col-span-1 pt-2">
                  <ChevronRight className="w-8 h-8" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ── SECTION 7: Project Proof ── */}
      <section className="bg-[#F8F9FA] py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Our Work in Agra &amp; Uttar Pradesh
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-10">
          {[
            { src: "/agra-hero.webp", caption: "Azizpur, Uttar Pradesh" },
            { src: "/agra-project-1.webp", caption: "Bamrauli Ahir, Agra" },
          ].map((img) => (
            <div key={img.caption} className="relative">
              <div className="relative h-[300px] w-full rounded-xl shadow-md overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  style={{ objectFit: "cover" }}
                  className="rounded-xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <p className="text-center text-gray-600 text-sm mt-3 font-medium">
                {img.caption}
              </p>
            </div>
          ))}
        </div>
        <p className="text-gray-500 text-sm text-center mt-6">
          GPS-verified installations across Agra and Uttar Pradesh
        </p>
      </section>

      {/* ── SECTION 8: Testimonials ── */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Customer Testimonials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-10">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl shadow-md p-6 border-t-4 border-[#1B5E20]"
            >
              <p className="text-yellow-400">⭐⭐⭐⭐⭐</p>
              <p className="text-gray-700 italic mt-2 leading-relaxed text-sm">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="font-bold text-gray-900 mt-4">{t.name}</p>
              <p className="text-gray-500 text-sm">{t.address}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 8b: Director Video ── */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Hear It From Our Director
        </h2>
        <p className="text-gray-500 text-sm text-center mt-3 max-w-xl mx-auto">
          Why solar makes sense for every Indian home and business — explained
          by Arun Singh Yadav, Sales Director, Bushnell Technik LLP
        </p>
        <div className="max-w-[800px] mx-auto mt-10">
          <div className="aspect-video rounded-2xl shadow-xl overflow-hidden">
            {videoLoaded ? (
              <iframe
                src="https://www.youtube.com/embed/i385XxYdbJs?autoplay=1"
                title="Arun Singh Yadav — Why solar makes sense for every Indian home"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => {
                  setVideoLoaded(true);
                  trackEvent('video_play', 'director-video-agra');
                }}
                className="w-full h-full bg-gray-100 rounded-2xl flex flex-col items-center justify-center group"
                aria-label="Play video"
              >
                <div className="w-20 h-20 rounded-full bg-[#1B5E20] flex items-center justify-center shadow-lg group-hover:bg-green-900 transition-colors">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-sm mt-3">Click to watch</p>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Team ── */}
      <section className="bg-[#1B5E20] py-16 px-6">
        <h2 className="text-white text-3xl font-bold text-center">
          Your Local Agra Solar Team
        </h2>
        <p className="text-white/75 text-center mt-3 max-w-xl mx-auto">
          We are not a distant company. Our team is based in Agra and available
          6 days a week.
        </p>
        <div className="max-w-[700px] mx-auto mt-10 relative w-full">
          <Image
            src="/agra-team.webp"
            alt="Bushnell Technik solar installation team in Agra"
            width={700}
            height={467}
            className="rounded-2xl shadow-xl w-full h-auto"
            style={{ height: 'auto' }}
          />
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-12 mt-10 text-white text-center">
          <div>
            <p className="font-semibold"><MapPin className="w-5 h-5 text-white inline mr-2" />Agra Office</p>
            <p className="text-white/75 text-sm mt-1">
              1/37A Madhu Nagar, Gwalior Road
            </p>
          </div>
          <div>
            <p className="font-semibold"><Clock className="w-5 h-5 text-white inline mr-2" />Available</p>
            <p className="text-white/75 text-sm mt-1">Mon–Sun, 9AM–7PM</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Final CTA ── */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-4xl font-black text-gray-900">
          Ready to Cut Your Electricity Bill?
        </h2>
        <p className="text-gray-600 text-lg mt-4 max-w-xl mx-auto">
          Join 100+ Agra families already saving with solar. Get your free site
          visit today.
        </p>
        <div className="flex justify-center mt-10">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'agra-landing')}
            className="bg-[#8BC34A] text-gray-900 font-bold px-10 py-4 rounded-lg text-lg hover:bg-lime-500 transition-colors"
          >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="inline mr-2" />WhatsApp Us Now
          </a>
        </div>
      </section>

      <Footer />

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden border-t shadow-lg bg-white" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <a
          href={CALL_TEL}
          className="w-1/3 py-4 font-bold text-base bg-[#1B5E20] text-white flex items-center justify-center gap-2"
          onClick={() => {
            if (typeof window !== 'undefined' && (window as any).gtag) {
              (window as any).gtag('event', 'call_now_click', {
                event_category: 'Lead',
                event_label: 'agra-mobile-sticky',
                value: 1
              });
            }
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', 'agra-landing')}
          className="w-1/3 py-4 font-bold text-base bg-[#25D366] text-white flex items-center justify-center gap-2"
        >
          <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="invert" />
          WhatsApp
        </a>
        <a
          href="#lead-form"
          className="w-1/3 py-4 font-bold text-base bg-[#1B5E20] text-white flex items-center justify-center gap-2"
          onClick={() => {
            if (typeof window !== 'undefined' && (window as any).gtag) {
              (window as any).gtag('event', 'sticky_site_visit_click', {
                event_category: 'Lead',
                event_label: 'agra-mobile-sticky',
                value: 1
              });
            }
          }}
        >
          📅 Book Site Visit
        </a>
      </div>
    </div>
  );
}
