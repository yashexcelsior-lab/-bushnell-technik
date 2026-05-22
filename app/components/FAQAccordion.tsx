"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How do I know how many kW system I need?",
    a: "We assess your monthly electricity bill and available roof space during a free site visit and recommend the exact system size. No guesswork — our engineers size the system based on your actual consumption data.",
  },
  {
    q: "Is the PM Surya Ghar subsidy available for me?",
    a: "The PM Surya Ghar subsidy is available for residential properties across India. As a registered EPC partner we handle the entire application and disbursement process — you do not need to visit any government office.",
  },
  {
    q: "How long does installation take?",
    a: "Residential systems are typically installed in 2 to 3 days after advance payment. Commercial and ground mounted timelines depend on scale and are discussed during the consultation call.",
  },
  {
    q: "Which solar panel brands do you use?",
    a: "We work with Adani Solar, Aatmanirbhar, ReNew Power, Tata Power Solaroof, Luminous Solar and Eastman. Brand selection depends on project requirements and customer preference.",
  },
  {
    q: "Do you provide after-sales service?",
    a: "Yes. We provide post-installation support, monitoring guidance and maintenance services to ensure your plant performs optimally across its 25 year lifetime.",
  },
  {
    q: "Can my factory or office go solar?",
    a: "Absolutely. We design and execute high-capacity systems for factories, warehouses, offices, hospitals and institutions with payback periods of 3 to 5 years.",
  },
  {
    q: "Do you handle net metering registration?",
    a: "Yes. Net metering registration with your local DISCOM is part of our end-to-end process. You do not need to follow up with the electricity department yourself.",
  },
  {
    q: "Which states do you operate in?",
    a: "We are currently active across Uttar Pradesh with operations in Agra and Aligarh. We are expanding to Rajasthan, Uttarakhand, Odisha and other states. Contact us to check availability in your area.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
      {faqs.map((faq, i) => (
        <div key={i}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors"
            aria-expanded={open === i}
          >
            <span className="font-medium text-dark text-sm pr-4">{faq.q}</span>
            <svg
              className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                open === i ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {open === i && (
            <div className="px-6 pb-5 bg-white">
              <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
