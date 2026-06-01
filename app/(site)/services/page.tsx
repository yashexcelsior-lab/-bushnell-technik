import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Solar Installation Services | Residential, Commercial, Ground Mounted",
  description:
    "Bushnell Technik LLP offers rooftop solar for homes, high-capacity systems for factories and offices, and large-scale ground-mounted solar farms across Uttar Pradesh and North India.",
  keywords:
    "residential solar installation UP, commercial solar factory, ground mounted solar farm, PM Surya Ghar installer, UPNEDA EPC solar services",
};

const residentialSteps = [
  {
    title: "Electricity Bill Review",
    desc: "We analyse your monthly bill to size the right system for your home.",
  },
  {
    title: "Roof & Site Assessment",
    desc: "Our engineer visits your site, checks roof area, orientation, and shading.",
  },
  {
    title: "Subsidy Application",
    desc: "We file your PM Surya Ghar application and UPNEDA registration on your behalf.",
  },
  {
    title: "Installation",
    desc: "Certified technicians install the panels, inverter, and wiring — usually in one day.",
  },
  {
    title: "Net Metering & Handover",
    desc: "We coordinate with DISCOM for net metering, then hand over a fully commissioned system.",
  },
];

const commercialSteps = [
  {
    title: "Load Analysis",
    desc: "We study your electricity bills and load pattern to design the optimal system size.",
  },
  {
    title: "Structural Feasibility",
    desc: "Our engineers assess roof load capacity and structural compatibility.",
  },
  {
    title: "Proposal & ROI Report",
    desc: "You receive a detailed proposal with expected payback period and annual savings.",
  },
  {
    title: "Procurement & Installation",
    desc: "We procure premium-brand equipment and deploy our certified project team.",
  },
  {
    title: "Commissioning & Support",
    desc: "System commissioning, net metering, and ongoing O&M support as needed.",
  },
];

const groundSteps = [
  {
    title: "Land Feasibility Study",
    desc: "We assess land suitability — area, soil, access roads, grid proximity.",
  },
  {
    title: "DPR Preparation",
    desc: "Detailed Project Report prepared for financing and regulatory approvals.",
  },
  {
    title: "Design & Engineering",
    desc: "System layout, stringing design, and single-line diagrams by our in-house team.",
  },
  {
    title: "Procurement & Civil Works",
    desc: "Module supply, inverter installation, mounting structures, and cabling.",
  },
  {
    title: "Grid Synchronisation",
    desc: "Coordination with the DISCOM for grid connection and power evacuation.",
  },
];

const residentialBrands = [
  "Adani Solar",
  "Aatmanirbhar",
  "Luminous Solar",
  "Eastman",
];
const commercialBrands = [
  "Adani Solar",
  "ReNew Power",
  "Havells",
  "K Solare",
];
const groundBrands = [
  "Adani Solar",
  "Tata Power Solaroof",
  "ReNew Power",
  "Solar Yaan",
  "VSOLE",
];

function StepList({
  steps,
}: {
  steps: { title: string; desc: string }[];
}) {
  return (
    <ol className="space-y-5">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
            {i + 1}
          </div>
          <div>
            <p className="font-semibold text-dark text-sm">{step.title}</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              {step.desc}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function BrandPills({ brands }: { brands: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {brands.map((b) => (
        <span
          key={b}
          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
        >
          {b}
        </span>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="bg-primary text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">Our Solar Services</h1>
          <p className="mt-4 text-white/75 max-w-2xl text-base leading-relaxed">
            From a single home rooftop to a multi-megawatt ground-mounted farm —
            we design, install, and commission solar systems of every scale.
          </p>
        </div>
      </section>

      {/* ── RESIDENTIAL ── */}
      <section className="bg-white py-16 lg:py-20" id="residential">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                  />
                </svg>
                Residential Solar
              </div>
              <h2 className="text-3xl font-bold text-dark mb-4">
                Rooftop Solar for Your Home
              </h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
                <p>
                  Whether you have a monthly bill of ₹1,500 or ₹15,000, there
                  is a solar system sized correctly for your home. We help you
                  understand exactly how much you can save, apply for the PM
                  Surya Ghar subsidy, and get you generating your own clean
                  electricity.
                </p>
                <p>
                  Typical residential systems we install range from{" "}
                  <strong>1 kW to 10 kW</strong>. With UPNEDA and PM Surya Ghar
                  registration, eligible customers receive subsidies directly
                  from the government — subsidy support up to ₹1,08,000 for eligible customers.
                </p>
              </div>

              <div className="bg-light-gray rounded-lg p-5 mb-6">
                <p className="text-sm font-semibold text-dark mb-1">
                  Key Benefits
                </p>
                <ul className="text-sm text-gray-600 space-y-1.5 mt-2">
                  {[
                    "Up to 90% reduction in monthly electricity bill",
                    "PM Surya Ghar subsidy support up to ₹1,08,000 for eligible customers",
                    "25-year panel performance warranty",
                    "Free site visit and quotation",
                    "Net metering coordinated with DISCOM",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-semibold text-dark mb-2 uppercase tracking-wide">
                Brands We Use
              </p>
              <BrandPills brands={residentialBrands} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-dark mb-5">
                How the Process Works
              </h3>
              <StepList steps={residentialSteps} />
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-block bg-primary text-white font-semibold px-5 py-2.5 rounded hover:bg-primary/90 transition-colors text-sm"
                >
                  Get Free Residential Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMERCIAL & INDUSTRIAL ── */}
      <section className="bg-light-gray py-16 lg:py-20" id="commercial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="lg:order-2">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21"
                  />
                </svg>
                Commercial &amp; Industrial
              </div>
              <h2 className="text-3xl font-bold text-dark mb-4">
                High-Capacity Systems for Businesses
              </h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
                <p>
                  Factories, warehouses, hospitals, schools, and offices across
                  UP are switching to solar to protect themselves from rising
                  electricity tariffs. A well-designed solar system delivers
                  payback in 3–5 years and continues generating free electricity
                  for 25+ years.
                </p>
                <p>
                  We handle everything — from load analysis and structural
                  assessment to procurement, installation, net metering, and
                  ongoing O&amp;M. Systems from{" "}
                  <strong>50 kW to 5 MW and beyond.</strong>
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 mb-6 border border-gray-100">
                <p className="text-sm font-semibold text-dark mb-1">
                  Key Benefits
                </p>
                <ul className="text-sm text-gray-600 space-y-1.5 mt-2">
                  {[
                    "Dramatically lower per-unit electricity cost",
                    "3–5 year payback period for most businesses",
                    "Protection against future tariff hikes",
                    "Accelerated depreciation tax benefit (40%)",
                    "Dedicated project manager assigned",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-semibold text-dark mb-2 uppercase tracking-wide">
                Brands We Use
              </p>
              <BrandPills brands={commercialBrands} />
            </div>

            <div className="lg:order-1">
              <h3 className="text-lg font-semibold text-dark mb-5">
                How the Process Works
              </h3>
              <StepList steps={commercialSteps} />
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-block bg-primary text-white font-semibold px-5 py-2.5 rounded hover:bg-primary/90 transition-colors text-sm"
                >
                  Get Free Commercial Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GROUND MOUNTED ── */}
      <section className="bg-white py-16 lg:py-20" id="ground-mounted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                  />
                </svg>
                Ground Mounted
              </div>
              <h2 className="text-3xl font-bold text-dark mb-4">
                Large-Scale Solar Farms
              </h2>
              <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
                <p>
                  If you own land in Uttar Pradesh, Rajasthan, Uttarakhand or
                  Odisha, we can help you put it to work generating solar energy.
                  We execute ground-mounted projects from{" "}
                  <strong>1 MW and above</strong>, handling the entire EPC scope
                  from civil works to grid synchronisation.
                </p>
                <p>
                  Whether you are looking to sell power through a PPA, set up a
                  captive project for your own consumption, or participate in a
                  government tender — our team has the engineering and regulatory
                  expertise to deliver.
                </p>
              </div>

              <div className="bg-light-gray rounded-lg p-5 mb-6">
                <p className="text-sm font-semibold text-dark mb-1">
                  Key Benefits
                </p>
                <ul className="text-sm text-gray-600 space-y-1.5 mt-2">
                  {[
                    "Full turnkey EPC — design to commissioning",
                    "PPA, captive, and open-access models",
                    "Government tender project expertise",
                    "Expansion into Rajasthan, Uttarakhand, Odisha",
                    "Post-commissioning O&M available",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-semibold text-dark mb-2 uppercase tracking-wide">
                Brands We Use
              </p>
              <BrandPills brands={groundBrands} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-dark mb-5">
                How the Process Works
              </h3>
              <StepList steps={groundSteps} />
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-block bg-primary text-white font-semibold px-5 py-2.5 rounded hover:bg-primary/90 transition-colors text-sm"
                >
                  Discuss Your Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-primary text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Not sure which solution fits you?
          </h2>
          <p className="text-white/75 text-sm mb-6 max-w-xl mx-auto">
            Our team will help you understand the right system size, expected
            savings, and applicable subsidies — completely free.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-dark font-semibold px-6 py-3 rounded hover:bg-accent/90 transition-colors"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
