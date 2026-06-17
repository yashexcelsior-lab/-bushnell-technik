import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "../components/LeadForm";
import FAQAccordion from "../components/FAQAccordion";
import WhatsAppHeroButton from "../components/WhatsAppHeroButton";

export const metadata: Metadata = {
  title: "India's Trusted Solar EPC Partner | Bushnell Technik LLP",
  description:
    "Bushnell Technik LLP — Pan India Solar EPC Company. UPNEDA & PM Surya Ghar registered. Subsidy support up to ₹1,08,000 for eligible customers. Residential, commercial and ground-mounted solar solutions.",
  keywords:
    "solar EPC UP, rooftop solar Agra, rooftop solar Aligarh, PM Surya Ghar, UPNEDA solar installer, solar subsidy Uttar Pradesh",
};

const stats = [
  { value: "20 MW+", label: "C&I Projects Installed" },
  { value: "5 MW+", label: "Ground Mounted Projects" },
  { value: "800 kW+", label: "Residential Projects" },
  { value: "100%", label: "Subsidy Assistance Provided" },
];

const services = [
  {
    title: "Residential Solar",
    description:
      "Rooftop solar for homes. We assess your electricity bill and roof, recommend the right system size, and handle the entire PM Surya Ghar subsidy process end to end.",
    photoSrc: "/residential-solar.webp",
    photoAlt: "Residential rooftop solar installation",
  },
  {
    title: "Commercial & Industrial",
    description:
      "For factories, warehouses, offices and institutions. High-capacity rooftop systems designed to cut your electricity costs dramatically with fast ROI.",
    photoSrc: "/commercial-solar.webp",
    photoAlt: "Commercial and industrial solar installation",
  },
  {
    title: "Ground Mounted",
    description:
      "Large scale solar farms on open land. We design, supply and execute ground mounted projects from 1 MW and above across North India.",
    photoSrc: "/ground-solar.webp",
    photoAlt: "Ground mounted solar farm",
  },
];

type WhyUsItem = {
  title: string;
  description: string;
  Icon: () => React.ReactElement;
};

const whyUs: WhyUsItem[] = [
  {
    title: "UPNEDA & PM Surya Ghar Registered",
    description:
      "We are an officially registered EPC partner. Your subsidy is guaranteed and disbursed directly through us.",
    Icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 01.75 12c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.25-8.25-3.286zm0 13.036h.008v.008H12v-.008z"
        />
      </svg>
    ),
  },
  {
    title: "End to End Execution",
    description:
      "From free site visit and quotation to installation, net metering, and subsidy paperwork — we handle everything.",
    Icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
  },
  {
    title: "Premium Brands Only",
    description:
      "We work with Adani Solar, Aatmanirbhar, ReNew Power, Havells, Luminous and other top-tier manufacturers.",
    Icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
        />
      </svg>
    ),
  },
  {
    title: "Presence Across India",
    description:
      "Active operations in Agra and Aligarh with city-based field teams. Expanding to Rajasthan, Uttarakhand and Odisha.",
    Icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Free Visit & Design for Maximum Power",
    description:
      "Our team visits your home to check your rooftop and take measurements, so your solar system is designed for maximum power generation.",
  },
  {
    title: "Consultation for Plant",
    description:
      "We share a personalised solar plant requirement, so you can easily understand system size and the savings you will get yearly.",
  },
  {
    title: "We Install & Handle the Subsidy",
    description:
      "Our experts install your solar system and take care of all government paperwork, including the subsidy — no follow-ups needed from you.",
  },
  {
    title: "Solar On. You Save. We Maintain.",
    description:
      "Your system is switched on, savings begin, and we handle regular maintenance to ensure smooth performance year after year.",
  },
];

const brands = [
  "Adani Solar",
  "Aatmanirbhar",
  "ReNew Power",
  "Tata Power Solaroof",
  "K Solare",
  "Luminous Solar",
  "Eastman",
  "Solar Yaan",
  "VSOLE",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative text-white overflow-hidden min-h-[90dvh] flex items-center">
        <Image
          src="/hero-solar.webp"
          alt=""
          fill
          className="object-cover z-0"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/40 z-10" aria-hidden="true" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              India&apos;s Trusted Solar EPC Partner
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Pan India Solar EPC Company. UPNEDA &amp; PM Surya Ghar Registered.
              Free site visit. Subsidy support up to ₹1,08,000 for eligible
              customers. Fast installation and end-to-end subsidy assistance.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-white text-primary font-semibold px-8 py-4 rounded-lg hover:bg-white/90 transition-colors text-base"
              >
                Get Free Assessment
              </Link>
              <WhatsAppHeroButton />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-white border-b border-gray-100 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-sm text-gray-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-light-gray py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Solar Solutions For Every Need
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc) => (
              <article
                key={svc.title}
                className="bg-white rounded-xl overflow-hidden border-t-4 border-primary shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative w-full h-[220px]">
                  <Image
                    src={svc.photoSrc}
                    alt={svc.photoAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-7">
                  <h3 className="text-lg font-semibold text-dark mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {svc.description}
                  </p>
                  <Link
                    href="/services"
                    className="text-primary text-sm font-semibold hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-primary text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Bushnell Technik is Trusted Solar EPC Partner
            </h2>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-6 bg-white/10 rounded-lg"
              >
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#dcfce7] flex items-center justify-center text-[#1B5E20]">
                    <item.Icon />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIRECTOR VIDEO ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Hear It From Our Director
          </h2>
          <p className="mt-4 text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Why solar makes sense for every Indian home and business — explained
            by Arun Singh Yadav, Sales Director, Bushnell Technik LLP
          </p>
          <div className="mt-10 max-w-[800px] mx-auto">
            <div className="relative aspect-video rounded-2xl shadow-xl overflow-hidden border-2 border-primary">
              <iframe
                src="https://www.youtube.com/embed/i385XxYdbJs"
                title="Arun Singh Yadav, Sales Director — Why solar makes sense for every Indian home and business"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-light-gray py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Simplified Solar Journey For You
            </h2>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Steps */}
            <div className="relative">
              <div
                className="absolute left-5 top-5 bottom-5 w-0.5 bg-primary/20"
                aria-hidden="true"
              />
              <ol className="space-y-8">
                {steps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-6">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm z-10 shrink-0">
                      {i + 1}
                    </div>
                    <div className="pt-1">
                      <h3 className="font-semibold text-dark mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Image */}
            <div className="relative min-h-[400px] lg:min-h-0">
              <Image
                src="/consultation-solar.webp"
                alt="Solar consultation and installation process"
                fill
                className="object-cover rounded-2xl shadow-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND PARTNERS ── */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Our Trusted Brand Partners
            </h2>
          </header>

          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-dark shadow-sm"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-16 lg:py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-500 text-sm">
              Everything you need to know about going solar
            </p>
          </header>
          <div className="max-w-3xl mx-auto">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* ── LEAD FORM ── */}
      <section className="bg-dark py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <header className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Get a Free Solar Assessment
              </h2>
              <p className="mt-3 text-white/60 text-sm">
                We respond within 24 hours. No spam, ever.
              </p>
            </header>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
