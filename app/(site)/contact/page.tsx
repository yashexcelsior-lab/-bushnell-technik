import type { Metadata } from "next";
import LeadForm from "../../components/LeadForm";

export const metadata: Metadata = {
  title: "Contact Us | Get Free Solar Quote | Bushnell Technik LLP",
  description:
    "Contact Bushnell Technik LLP for a free solar assessment. We serve Agra, Aligarh and all of Uttar Pradesh. Call +91 98885 98855 or fill in our quick enquiry form.",
  keywords:
    "contact solar company UP, solar quote Agra, solar assessment Aligarh, Bushnell Technik contact, free solar consultation",
};

const offices = [
  {
    name: "Head Office",
    address: [
      "B-1006 Titanium City Center,",
      "Near Sachin Tower, 100ft Road,",
      "Satellite, Ahmedabad,",
      "Gujarat 380015",
    ],
    phones: ["+91 98885 98855", "+91 82796 80944"],
    emails: ["arun@bushnelltechnik.in", "akshat@bushnelltechnik.in"],
  },
  {
    name: "Branch Office — Agra",
    address: [
      "1/37A Madhu Nagar,",
      "Gwalior Road,",
      "Agra,",
      "Uttar Pradesh 282001",
    ],
    phones: ["+91 98885 98855"],
    emails: ["arun@bushnelltechnik.in"],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="bg-primary text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold">Get in Touch</h1>
          <p className="mt-4 text-white/75 max-w-xl text-base leading-relaxed">
            Fill in the form below or call us directly. We respond to every
            enquiry within 24 hours.
          </p>
        </div>
      </section>

      {/* ── LEAD FORM + OFFICES ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Lead Form */}
            <div className="lg:col-span-3 bg-dark rounded-lg p-8">
              <h2 className="text-xl font-bold text-white mb-2">
                Get a Free Solar Assessment
              </h2>
              <p className="text-white/60 text-sm mb-6">
                We respond within 24 hours. No spam, ever.
              </p>
              <LeadForm source="contact-page" />
            </div>

            {/* Office Cards */}
            <div className="lg:col-span-2 space-y-6">
              {offices.map((office) => (
                <address
                  key={office.name}
                  className="not-italic bg-light-gray rounded-lg p-6"
                >
                  <h3 className="font-semibold text-dark mb-4">
                    {office.name}
                  </h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex gap-3">
                      <svg
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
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
                      <div>
                        {office.address.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <svg
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                        />
                      </svg>
                      <div>
                        {office.phones.map((phone) => (
                          <p key={phone}>
                            <a
                              href={`tel:${phone.replace(/\s/g, "")}`}
                              className="hover:text-primary transition-colors"
                            >
                              {phone}
                            </a>
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <svg
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                      </svg>
                      <div>
                        {office.emails.map((email) => (
                          <p key={email}>
                            <a
                              href={`mailto:${email}`}
                              className="hover:text-primary transition-colors break-all"
                            >
                              {email}
                            </a>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </address>
              ))}

              {/* Social links */}
              <div className="bg-light-gray rounded-lg p-6">
                <h3 className="font-semibold text-dark mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/bushnell_technik_llp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors"
                    aria-label="Bushnell Technik on Instagram"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    @bushnell_technik_llp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ── */}
      <section className="bg-light-gray py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark mb-6">Find Us</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ahmedabad map placeholder */}
            <div>
              <p className="text-sm font-medium text-gray-500 mb-3">
                Head Office — Ahmedabad
              </p>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center border border-gray-300">
                <div className="text-center">
                  <svg
                    className="w-10 h-10 text-gray-400 mx-auto mb-2"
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
                  <p className="text-sm text-gray-500">
                    Titanium City Center, Satellite
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Ahmedabad, Gujarat 380015
                  </p>
                </div>
              </div>
            </div>

            {/* Agra map placeholder */}
            <div>
              <p className="text-sm font-medium text-gray-500 mb-3">
                Branch Office — Agra
              </p>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center border border-gray-300">
                <div className="text-center">
                  <svg
                    className="w-10 h-10 text-gray-400 mx-auto mb-2"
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
                  <p className="text-sm text-gray-500">Madhu Nagar, Gwalior Road</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Agra, Uttar Pradesh 282001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
