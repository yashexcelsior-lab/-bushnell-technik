"use client";

import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "../components/LeadForm";
import { MessageCircle, ChevronRight, ShieldCheck, Sun, Zap, IndianRupee, MapPin, Clock, Phone, CalendarCheck, Home, Building, Factory } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919274550476?text=Hi%2C%20I%20want%20to%20know%20more%20about%20rooftop%20solar%20for%20my%20home.";
const CALL_TEL = "tel:+919274550476";

const testimonials = [
  {
    name: "Rajendra Singh Chahar",
    location: "Agra, Uttar Pradesh",
    rating: 5,
    text: "Our electricity bill dropped from ₹3,148 to just ₹260 after Bushnell Technik installed our solar system. The entire process from site visit to subsidy was handled by their team. Highly recommended.",
  },
  {
    name: "Hansa Vati",
    location: "Agra, Uttar Pradesh",
    rating: 5,
    text: "Very professional team. They visited our home, explained everything clearly, and completed the installation in just 2 days. The government subsidy was processed without any hassle.",
  },
  {
    name: "Narendra Singh",
    location: "Agra, Uttar Pradesh",
    rating: 5,
    text: "I was skeptical at first but Bushnell Technik's team gave me full confidence. Our rooftop solar is working perfectly and we are saving over ₹2,500 every month on electricity.",
  },
  {
    name: "Manjula Sharma",
    location: "Agra, Uttar Pradesh",
    rating: 5,
    text: "Best decision we made for our home. The subsidy amount was disbursed directly and the system has been running smoothly since installation. Thank you Bushnell Technik.",
  },
  {
    name: "Jyoti Singh",
    location: "Aligarh, Uttar Pradesh",
    rating: 5,
    text: "We were worried about the installation damaging our roof but the team was very careful. System has been running perfectly for months now and our electricity bill has dropped significantly.",
  },
  {
    name: "Promod Kumar",
    location: "Firozabad, Uttar Pradesh",
    rating: 5,
    text: "Excellent service. From the free site visit to the final installation, everything was handled professionally. Our monthly electricity bill has reduced by over 80 percent. Highly recommended.",
  },
  {
    name: "Geeta Devi",
    location: "Aligarh, Uttar Pradesh",
    rating: 5,
    text: "Very happy with the service. The Bushnell Technik team explained everything about the solar system and subsidy in simple language. Installation was quick and our electricity bills have come down drastically.",
  },
  {
    name: "Gulshan Sharma",
    location: "Aligarh, Uttar Pradesh",
    rating: 4,
    text: "Good team, professional work. They handled all the government paperwork for the subsidy and kept us updated throughout. The system is working well and we are saving money every month.",
  },
  {
    name: "Usha",
    location: "Bulandshahar, Uttar Pradesh",
    rating: 5,
    text: "Excellent experience from start to finish. The team was punctual, the installation was neat, and the subsidy was processed without any issues. Would definitely recommend Bushnell Technik to friends and family.",
  },
  {
    name: "Munni",
    location: "Bulandshahar, Uttar Pradesh",
    rating: 4,
    text: "We had many questions before going solar but the Bushnell Technik team answered everything patiently. The installation was done in 2 days and our monthly electricity cost has reduced significantly.",
  },
];

const steps = [
  {
    title: "Free Site Visit",
    description:
      "Our Aligarh team visits your home, checks your roof and electricity bill at zero cost.",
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

const ALIGARH_FAQS = [
  {
    q: "How much does a rooftop solar system cost in Aligarh?",
    a: "A typical 3kW residential system costs between ₹1.8–2.2 lakh before subsidy. After the PM Surya Ghar government subsidy of up to ₹1,08,000, your net cost can be as low as ₹72,000–₹1.1 lakh. Our Aligarh team provides a detailed, no-obligation quote after the free site visit.",
  },
  {
    q: "How long does installation take in Aligarh?",
    a: "Once you approve the quote and complete documentation, our team installs your system in 2–3 days. The entire process from site visit to installation typically takes 7–10 days.",
  },
  {
    q: "Does Bushnell Technik have an office in Aligarh?",
    a: "Yes. We have a local office in Aligarh on Lal Diggi Road, near Nagar Nigam Office. Our Aligarh team is available 6 days a week and can reach you quickly for the free site visit and installation.",
  },
  {
    q: "What is the PM Surya Ghar subsidy and am I eligible?",
    a: "PM Surya Ghar Muft Bijli Yojana is a central government scheme providing subsidies up to ₹1,08,000 for residential rooftop solar. You are eligible if you own your home and have a valid electricity connection. Our Aligarh team handles all the paperwork and subsidy application on your behalf.",
  },
  {
    q: "How much roof space do I need?",
    a: "A 3kW system requires approximately 200–250 square feet of shadow-free roof space. Our team checks this during the free site visit and recommends the right system size for your roof and electricity consumption.",
  },
  {
    q: "What happens after I submit the form?",
    a: "Our Aligarh team will call you within 2 hours to confirm a convenient time for the free site visit. There is no cost and no obligation — we visit, assess your roof, and give you a detailed quote. You decide whether to proceed.",
  },
];

function AligarhFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
          {ALIGARH_FAQS.map((faq, i) => (
            <div key={i}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={open === i}
              >
                <span className="font-medium text-dark text-sm pr-4">{faq.q}</span>
                <ChevronRight
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${open === i ? "rotate-90" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 bg-white">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECT_IMAGES = [
  { src: "/agra-hero.webp", caption: "Azizpur, Uttar Pradesh" },
  { src: "/agra-project-1.webp", caption: "Bamrauli Ahir, Uttar Pradesh" },
  { src: "/agra-install-3.webp", caption: "Uttar Pradesh", alt: "Solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-install-4.webp", caption: "Uttar Pradesh", alt: "Solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-install-5.webp", caption: "Uttar Pradesh", alt: "Solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-install-6.webp", caption: "Uttar Pradesh", alt: "Solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-commercial-1.webp", caption: "Uttar Pradesh", alt: "Commercial solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-commercial-2.webp", caption: "Uttar Pradesh", alt: "Commercial solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-commercial-3.webp", caption: "Uttar Pradesh", alt: "Commercial solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-commercial-4.webp", caption: "Uttar Pradesh", alt: "Commercial solar installation in Aligarh by Bushnell Technik" },
  { src: "/agra-commercial-5.webp", caption: "Uttar Pradesh", alt: "Commercial solar installation in Aligarh by Bushnell Technik" },
];

function TestimonialsCarousel() {
  const [mounted, setMounted] = useState(false);
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="max-w-5xl mx-auto h-[300px] bg-gray-50 rounded-2xl animate-pulse" />
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="overflow-hidden embla__viewport" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t) => (
            <div key={t.name} className="flex-none w-[85%] md:w-[38%] mx-2">
              <div className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col border border-gray-100 border-t-4 border-t-[#1B5E20] h-full">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, si) => (
                    <svg
                      key={si}
                      className={`w-4 h-4 ${si < t.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-base text-gray-600 leading-relaxed flex-1 italic mb-4">&ldquo;{t.text}&rdquo;</p>
                <hr className="border-gray-200 mb-4" />
                <p className="font-bold text-gray-900 text-base">{t.name}</p>
                <p className="text-xs text-[#1B5E20] font-medium mt-0.5">{t.location}</p>
                <span className="inline-flex items-center gap-1 mt-2 text-xs text-gray-400 font-medium">
                  <svg className="w-3 h-3 text-[#1B5E20]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Customer
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCarousel() {
  const [mounted, setMounted] = useState(false);
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="max-w-5xl mx-auto h-[300px] bg-gray-100 rounded-2xl animate-pulse" />
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="overflow-hidden embla__gallery" ref={emblaRef}>
        <div className="flex">
          {PROJECT_IMAGES.map((img) => (
            <div key={img.src} className="flex-none w-[90%] md:w-[38%] mx-2">
              <div className="aspect-square w-full relative rounded-xl overflow-hidden shadow-md">
                <Image
                  src={img.src}
                  alt={img.alt ?? img.caption}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 90vw, 38vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AligarhPage() {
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
            onClick={() => {
              if (typeof window !== 'undefined' && (window as any).gtag) {
                (window as any).gtag('event', 'book_visit_click', {
                  event_category: 'Lead',
                  event_label: 'aligarh-header',
                  value: 1
                });
              }
            }}
          >
            Book Free Site Visit →
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'aligarh-header-whatsapp')}
            className="bg-[#25D366] text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-500 transition"
          >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="inline mr-2" />WhatsApp
          </a>
        </div>
      </header>

      {/* ── SECTION 2: Hero ── */}
      <section className="min-h-[85dvh] relative overflow-hidden flex items-center">
        <Image
          src="/agra-hero-1.webp"
          alt="Rooftop solar installation in Aligarh"
          fill
          style={{ objectFit: "cover" }}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex flex-col justify-center pl-6 md:pl-20 py-20 max-w-2xl">
          <span className="bg-white/20 text-white text-sm px-4 py-1 rounded-full backdrop-blur-sm inline-block mb-4 w-fit">
            🏛️ UPNEDA &amp; PM Surya Ghar Registered
          </span>
          <h1 className="text-white text-3xl md:text-5xl font-black leading-tight tracking-tight drop-shadow-lg">
            Cut Your Electricity Bill.
            <br />
            Every Month.{" "}
            <span className="text-[#8BC34A] whitespace-nowrap">For 25 Years.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium mt-4 drop-shadow-md max-w-xl">
            We build it once. You save for 25 years.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#lead-form"
              className="w-44 px-6 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 bg-white text-[#1B5E20] hover:bg-white/90 transition"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'book_visit_click', {
                    event_category: 'Lead',
                    event_label: 'aligarh-hero',
                    value: 1
                  });
                }
              }}
            >
              Book Free Site Visit →
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', 'aligarh-hero-whatsapp')}
              className="w-44 px-6 py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-green-500 transition"
            >
              <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="invert" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 2b: We Install Solar For ── */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
            We Install Solar For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <Home size={36} className="text-[#1B5E20] mb-4" />
              <p className="font-bold text-gray-900 text-lg mb-2">Homes &amp; Residences</p>
              <p className="text-gray-500 text-sm leading-relaxed">Save up to 90% on your electricity bill. Get PM Surya Ghar subsidy up to ₹1,08,000 for eligible homes.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <Building size={36} className="text-[#1B5E20] mb-4" />
              <p className="font-bold text-gray-900 text-lg mb-2">Housing Societies</p>
              <p className="text-gray-500 text-sm leading-relaxed">Reduce common area electricity costs and add long-term value to your society.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
              <Factory size={36} className="text-[#1B5E20] mb-4" />
              <p className="font-bold text-gray-900 text-lg mb-2">Commercial &amp; Industrial</p>
              <p className="text-gray-500 text-sm leading-relaxed">Power your business with clean energy and significantly reduce your operating costs.</p>
            </div>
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
          Real Results From Aligarh Families
        </h2>
        <p className="text-gray-600 text-center mt-3 max-w-2xl mx-auto">
          Same customer. Same home. Bill dropped from ₹3,148 to ₹260 after
          going solar with Bushnell Technik.
        </p>
        <div className="max-w-[900px] mx-auto mt-8 relative w-full">
          <Image
            src="/bill-comparison.webp"
            alt="Electricity bill before and after solar in Aligarh"
            width={900}
            height={500}
            className="rounded-xl shadow-lg w-full h-auto"
            style={{ height: 'auto' }}
          />
        </div>
        <div className="text-center mt-6">
          <span className="bg-green-100 text-green-800 font-semibold px-6 py-2 rounded-full inline-block">
            92% Bill Reduction — Verified Aligarh Customer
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
        <p className="text-sm text-accent text-center mb-4"><Zap size={14} className="inline mr-1 text-accent" /> Limited installation slots available this month — book your free site visit today.</p>
        <h2 className="text-white text-3xl font-bold text-center">
          Book Your Free Solar Site Visit
        </h2>
        <p className="text-white/70 text-center mt-2">
          Our Aligarh team will visit your home within 24 hours. No cost. No
          obligation.
        </p>
        <div className="bg-dark rounded-2xl max-w-xl mx-auto mt-10 p-8">
          <LeadForm source="aligarh-landing" defaultPincode="202001" />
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

      {/* ── SECTION 6b: FAQ ── */}
      <AligarhFAQ />

      {/* ── SECTION 7: Project Proof ── */}
      <section className="bg-[#F8F9FA] py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Our Work in Aligarh &amp; Uttar Pradesh
        </h2>
        <div className="mt-10">
          <ProjectCarousel />
        </div>
      </section>

      {/* ── SECTION 8: Testimonials ── */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Customer Testimonials
        </h2>
        <div className="mt-10">
          <TestimonialsCarousel />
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
                  trackEvent('video_play', 'director-video-aligarh');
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
          Your Local Aligarh Solar Team
        </h2>
        <p className="text-white/75 text-center mt-3 max-w-xl mx-auto">
          We are not a distant company. Our team is based in Aligarh and available
          6 days a week.
        </p>
        <div className="max-w-[700px] mx-auto mt-10 relative w-full">
          <Image
            src="/agra-team.webp"
            alt="Bushnell Technik solar installation team in Aligarh"
            width={700}
            height={467}
            className="rounded-2xl shadow-xl w-full h-auto"
            style={{ height: 'auto' }}
          />
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-12 mt-10 text-white text-center">
          <div>
            <p className="font-semibold"><MapPin className="w-5 h-5 text-white inline mr-2" />Aligarh Office</p>
            <p className="text-white/75 text-sm mt-1">
              Lal Diggi Road, Near Nagar Nigam Office
            </p>
          </div>
          <div>
            <p className="font-semibold"><Clock className="w-5 h-5 text-white inline mr-2" />Available</p>
            <p className="text-white/75 text-sm mt-1">Mon–Sat, 9AM–7PM</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Final CTA ── */}
      <section className="bg-white py-20 px-6 text-center">
        <h2 className="text-4xl font-black text-gray-900">
          Ready to Cut Your Electricity Bill?
        </h2>
        <p className="text-gray-600 text-lg mt-4 max-w-xl mx-auto">
          Join 500+ installations across Aligarh &amp; UP already saving with solar. Get your free site
          visit today.
        </p>
        <div className="flex justify-center mt-10">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', 'aligarh-cta-whatsapp')}
            className="bg-[#8BC34A] text-gray-900 font-bold px-10 py-4 rounded-lg text-lg hover:bg-lime-500 transition-colors"
          >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="inline mr-2" />WhatsApp Us Now
          </a>
        </div>
      </section>

      {/* ── ALIGARH-SPECIFIC FOOTER ── */}
      <footer className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand column */}
            <div>
              <p className="font-bold text-xl">Bushnell Technik LLP</p>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Pan India Solar EPC company delivering end-to-end solar solutions.
                PM Surya Ghar Registered EPC Partner.
              </p>
              <div className="mt-5 flex items-center gap-4">
                <a
                  href="https://www.instagram.com/bushnelltechnikllp"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bushnell Technik on Instagram"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/bushnell-technik-llp"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bushnell Technik on LinkedIn"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
              <ul className="space-y-2.5">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About Us" },
                  { href: "/services", label: "Services" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/75 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cities */}
            <div>
              <h3 className="font-semibold text-white text-sm uppercase tracking-wider mb-3">Cities</h3>
              <ul className="space-y-2">
                {[
                  { label: "Agra Solar", href: "/agra" },
                  { label: "Aligarh Solar", href: "/aligarh" },
                  { label: "Firozabad Solar", href: "/firozabad" },
                  { label: "Hathras Solar", href: "/hathras" },
                  { label: "Mathura Solar", href: "/mathura" },
                ].map((city) => (
                  <li key={city.href}>
                    <Link href={city.href} className="text-white/70 hover:text-white text-sm transition-colors">
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Services</h3>
              <ul className="space-y-2.5">
                {["Residential Solar", "Commercial & Industrial", "Ground Mounted Solar", "PM Surya Ghar Subsidy", "Net Metering"].map((s) => (
                  <li key={s}>
                    <Link href="/services" className="text-sm text-white/75 hover:text-white transition-colors">
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Contact</h3>
              <address className="not-italic space-y-4 text-sm text-white/75">
                <div>
                  <p className="font-medium text-white mb-0.5">Aligarh Office</p>
                  <p>Second Floor, Palhwan Tea Stall,</p>
                  <p>Near Nagar Nigam Office,</p>
                  <p>Lal Diggi Road,</p>
                  <p>Aligarh 202001</p>
                </div>
                <div className="space-y-1">
                  <p>
                    <a href="tel:+918279680944">+91 82796 80944</a>
                  </p>
                </div>
                <div className="space-y-1">
                  <p>
                    <a href="mailto:akshat@bushnelltechnik.in">akshat@bushnelltechnik.in</a>
                  </p>
                </div>
              </address>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="bg-[#164d1a] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-center items-center gap-3">
            <p className="text-xs text-white/60">© 2026 Bushnell Technik LLP. All Rights Reserved.</p>
            <Link href="/privacy-policy" className="text-xs text-white/60 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/cookie-policy" className="text-xs text-white/60 hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </footer>

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden border-t shadow-lg bg-white" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <a
          href={CALL_TEL}
          className="w-1/3 py-4 font-bold text-base bg-[#1B5E20] text-white flex items-center justify-center gap-1.5"
          onClick={() => {
            if (typeof window !== 'undefined' && (window as any).gtag) {
              (window as any).gtag('event', 'call_now_click', {
                event_category: 'Lead',
                event_label: 'aligarh-sticky',
                value: 1
              });
            }
          }}
        >
          <Phone size={18} />
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', 'aligarh-sticky-whatsapp')}
          className="w-1/3 py-4 font-bold text-base bg-[#25D366] text-white flex items-center justify-center gap-2"
        >
          <Image src="/whatsapp.svg" alt="WhatsApp" width={20} height={20} className="invert" />
          WhatsApp
        </a>
        <a
          href="#lead-form"
          className="w-1/3 py-4 font-bold text-base bg-[#1B5E20] text-white flex items-center justify-center gap-1.5"
          onClick={() => {
            if (typeof window !== 'undefined' && (window as any).gtag) {
              (window as any).gtag('event', 'sticky_site_visit_click', {
                event_category: 'Lead',
                event_label: 'aligarh-sticky',
                value: 1
              });
            }
          }}
        >
          <CalendarCheck size={18} />
          Book Visit
        </a>
      </div>
    </div>
  );
}
