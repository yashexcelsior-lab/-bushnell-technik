import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Bushnell Technik LLP Solar EPC",
  description:
    "Learn about Bushnell Technik LLP — a UPNEDA & PM Surya Ghar registered Solar EPC company based in Ahmedabad with operations across Uttar Pradesh. Meet our leadership and understand our mission.",
  keywords:
    "about Bushnell Technik, solar EPC company Ahmedabad, UPNEDA solar partner, Arun Singh Yadav solar",
};

const values = [
  {
    title: "Integrity",
    description:
      "We are transparent with every customer — from system sizing to subsidy eligibility. No hidden charges, no inflated promises.",
  },
  {
    title: "Quality First",
    description:
      "We source panels and inverters only from established, certified brands. Every installation is backed by full manufacturer warranties.",
  },
  {
    title: "Customer Ownership",
    description:
      "We handle every step from start to finish so you never have to coordinate between multiple vendors. One call resolves everything.",
  },
  {
    title: "Community Impact",
    description:
      "Every kilowatt we install reduces carbon emissions and electricity bills for Indian households and businesses.",
  },
];

const timeline = [
  {
    year: "2020",
    event: "Founded in Ahmedabad with a focus on residential solar installations in Gujarat.",
  },
  {
    year: "2022",
    event: "Expanded operations to Uttar Pradesh, establishing a branch office in Agra.",
  },
  {
    year: "2023",
    event:
      "Became a registered UPNEDA EPC partner, enabling subsidised solar installations across UP.",
  },
  {
    year: "2024",
    event:
      "Onboarded as an official PM Surya Ghar partner. Crossed 20 MW of commercial installations.",
  },
  {
    year: "2025",
    event:
      "Expanding to Rajasthan, Uttarakhand and Odisha. Launched ground-mounted project division.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="bg-primary text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">
            About Bushnell Technik LLP
          </h1>
          <p className="mt-4 text-white/75 max-w-2xl text-base leading-relaxed">
            A registered Solar EPC company delivering end-to-end solar solutions
            across North India.
          </p>
        </div>
      </section>

      {/* ── WHO WE ARE ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-dark mb-6">Who We Are</h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Bushnell Technik LLP is a Solar EPC (Engineering, Procurement
                  and Construction) company headquartered in Ahmedabad, Gujarat,
                  with an active branch office in Agra, Uttar Pradesh. We
                  specialise in delivering complete solar power solutions for
                  residential homes, commercial establishments, and large-scale
                  ground-mounted projects.
                </p>
                <p>
                  We are officially registered under{" "}
                  <strong className="text-dark">UPNEDA</strong> (Uttar Pradesh
                  New and Renewable Energy Development Agency) and are an
                  authorised partner for the{" "}
                  <strong className="text-dark">PM Surya Ghar</strong> scheme —
                  India&apos;s flagship rooftop solar subsidy programme. This
                  means our customers receive their subsidies reliably and on
                  time, directly routed through our registered EPC credentials.
                </p>
                <p>
                  Our team of engineers, project managers, and field executives
                  have cumulatively installed over 25 MW of solar capacity across
                  residential, commercial, and utility-scale projects. With a
                  strong presence in Agra and Aligarh, and expansion underway in
                  Rajasthan, Uttarakhand and Odisha, we are one of the fastest
                  growing solar EPC companies in North India.
                </p>
              </div>
            </div>

            {/* Quick facts panel */}
            <div className="bg-light-gray rounded-lg p-8">
              <h3 className="text-lg font-semibold text-dark mb-5">
                Company at a Glance
              </h3>
              <dl className="space-y-4">
                {[
                  { label: "Registered Office", value: "Ahmedabad, Gujarat" },
                  { label: "Branch Office", value: "Agra, Uttar Pradesh" },
                  {
                    label: "Registrations",
                    value: "UPNEDA, PM Surya Ghar, LLP",
                  },
                  {
                    label: "Operating States",
                    value: "Gujarat, Uttar Pradesh (expanding)",
                  },
                  { label: "Total Installed Capacity", value: ">25 MW" },
                  {
                    label: "Services",
                    value: "Residential, C&I, Ground Mounted",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between gap-4 border-b border-gray-200 pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-sm text-gray-500">{item.label}</dt>
                    <dd className="text-sm font-medium text-dark text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECTOR MESSAGE ── */}
      <section className="bg-light-gray py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-dark mb-10 text-center">
              A Message from Our Director
            </h2>
            <figure className="bg-white rounded-lg p-8 border-l-4 border-primary shadow-sm">
              <blockquote className="text-gray-700 text-sm leading-relaxed space-y-4">
                <p>
                  &ldquo;When we started Bushnell Technik, we saw a massive gap
                  between what solar could do for people in Uttar Pradesh and
                  what was actually being delivered. Most homeowners and small
                  business owners were either unaware of the subsidies available
                  to them, or were being misled by unregistered installers.
                </p>
                <p>
                  Our mission from day one has been simple: make solar
                  accessible, reliable, and completely hassle-free. We take care
                  of the paperwork, the subsidy applications, the net metering,
                  and the installation — so you can focus on what matters most
                  to you.
                </p>
                <p>
                  Being UPNEDA registered and a PM Surya Ghar partner is not
                  just a credential — it is our commitment to you that your
                  subsidy will arrive, your system will be installed correctly,
                  and you will never be left alone after the sale.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-lg">A</span>
                </div>
                <div>
                  <p className="font-semibold text-dark">Arun Singh Yadav</p>
                  <p className="text-sm text-gray-500">
                    Sales Director, Bushnell Technik LLP
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── OUR VALUES ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Our Values
            </h2>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <article
                key={v.title}
                className="bg-light-gray rounded-lg p-6 border-t-4 border-accent"
              >
                <h3 className="font-semibold text-dark mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {v.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNEY / TIMELINE ── */}
      <section className="bg-primary text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Journey</h2>
          </header>

          <ol className="relative border-l border-white/25 ml-4 space-y-8">
            {timeline.map((item) => (
              <li key={item.year} className="ml-8">
                <div className="absolute -left-3 flex items-center justify-center w-6 h-6 rounded-full bg-accent">
                  <div className="w-2 h-2 rounded-full bg-dark" />
                </div>
                <time className="text-accent font-bold text-sm">
                  {item.year}
                </time>
                <p className="mt-1 text-sm text-white/80 leading-relaxed max-w-xl">
                  {item.event}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── TEAM PLACEHOLDER ── */}
      <section className="bg-light-gray py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Our Team
            </h2>
            <p className="mt-3 text-gray-500 text-sm max-w-md mx-auto">
              A dedicated group of solar engineers, project managers, and
              customer success specialists across Ahmedabad and Agra.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {["Leadership", "Engineering", "Projects", "Sales"].map((dept) => (
              <div
                key={dept}
                className="bg-white rounded-lg p-6 text-center shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium text-dark">{dept}</p>
                <p className="text-xs text-gray-400 mt-1">Profiles coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-white py-14 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-dark mb-4">
            Ready to go solar?
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Talk to our team today — free consultation, no commitment.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded hover:bg-primary/90 transition-colors"
          >
            Get Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
