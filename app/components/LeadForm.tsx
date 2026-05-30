"use client";

import { useState } from "react";

type Tab = "residential" | "commercial" | "ground";

interface ResidentialData {
  name: string;
  whatsapp: string;
  pincode: string;
  bill: string;
}

interface CommercialData {
  name: string;
  whatsapp: string;
  pincode: string;
  businessType: string;
  bill: string;
}

interface GroundData {
  name: string;
  whatsapp: string;
  pincode: string;
  land: string;
  state: string;
}

function PillSelector({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            value === opt
              ? "bg-accent text-dark border-accent"
              : "bg-transparent text-white/80 border-white/30 hover:border-white/60 hover:text-white"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function TextInput({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-1.5">
        {label}
      </label>
      <input
        {...props}
        className="w-full bg-white/10 border border-white/20 text-white placeholder-white/35 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

function PhoneInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-1.5">
        WhatsApp Number
      </label>
      <div className="flex">
        <span className="bg-white/10 border border-white/20 border-r-0 text-white/50 px-3 py-2.5 rounded-l text-sm select-none">
          +91
        </span>
        <input
          type="tel"
          inputMode="numeric"
          placeholder="98765 43210"
          maxLength={10}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/35 rounded-r px-3 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors"
        />
      </div>
    </div>
  );
}

function SelectInput({
  label,
  children,
  ...props
}: { label: string } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-1.5">
        {label}
      </label>
      <select
        {...props}
        className="w-full bg-dark border border-white/20 text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors"
      >
        {children}
      </select>
    </div>
  );
}

const WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbypt8f8knQka9TzDpBiccymO3v_NWOjSYmVnLRtnkcxjsqevtXnrjvDQpEtXDnm_vxX/exec";

const tabs: { id: Tab; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial & Industrial" },
  { id: "ground", label: "Ground Mounted" },
];

interface LeadFormProps {
  source?: string;
}

export default function LeadForm({ source = "home-page" }: LeadFormProps) {
  const [activeTab, setActiveTab] = useState<Tab>("residential");
  const [submitted, setSubmitted] = useState(false);

  const [residential, setResidential] = useState<ResidentialData>({
    name: "",
    whatsapp: "",
    pincode: "",
    bill: "",
  });
  const [commercial, setCommercial] = useState<CommercialData>({
    name: "",
    whatsapp: "",
    pincode: "",
    businessType: "",
    bill: "",
  });
  const [ground, setGround] = useState<GroundData>({
    name: "",
    whatsapp: "",
    pincode: "",
    land: "",
    state: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data =
      activeTab === "residential"
        ? { type: "Residential", ...residential }
        : activeTab === "commercial"
          ? { type: "Commercial & Industrial", ...commercial }
          : { type: "Ground Mounted", ...ground };

    try {
      const params = new URLSearchParams({
        ...data,
        source: source,
      });

      await fetch(`${WEBHOOK_URL}?${params.toString()}`, {
        method: "GET",
        mode: "no-cors",
      });
    } catch (err) {
      console.error("Submission error:", err);
    }
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'form_submit', {
        event_category: 'Lead',
        event_label: source,
        value: 1
      });
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
          <svg
            className="w-8 h-8 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Thank you!</h3>
        <p className="text-white/75">
          Our team will call you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-accent hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Tab switcher */}
      <div className="flex bg-white/10 rounded-lg p-1 mb-6 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-2 rounded text-sm font-medium transition-colors text-center ${
              activeTab === tab.id
                ? "bg-white text-dark shadow-sm"
                : "text-white/65 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ── Residential ── */}
        {activeTab === "residential" && (
          <>
            <TextInput
              label="Full Name"
              type="text"
              placeholder="Your full name"
              value={residential.name}
              onChange={(e) =>
                setResidential({ ...residential, name: e.target.value })
              }
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PhoneInput
                value={residential.whatsapp}
                onChange={(v) =>
                  setResidential({ ...residential, whatsapp: v })
                }
              />
              <TextInput
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder="282001"
                maxLength={6}
                value={residential.pincode}
                onChange={(e) =>
                  setResidential({ ...residential, pincode: e.target.value })
                }
                required
              />
            </div>
            <div>
              <p className="text-sm font-medium text-white/80 mb-2">
                Monthly Electricity Bill
              </p>
              <PillSelector
                options={["<₹1,500", "₹1.5k–2.5k", "₹2.5k–4k", "₹4k–8k", ">₹8,000"]}
                value={residential.bill}
                onChange={(v) => setResidential({ ...residential, bill: v })}
              />
            </div>
          </>
        )}

        {/* ── Commercial & Industrial ── */}
        {activeTab === "commercial" && (
          <>
            <TextInput
              label="Full Name"
              type="text"
              placeholder="Your full name"
              value={commercial.name}
              onChange={(e) =>
                setCommercial({ ...commercial, name: e.target.value })
              }
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PhoneInput
                value={commercial.whatsapp}
                onChange={(v) =>
                  setCommercial({ ...commercial, whatsapp: v })
                }
              />
              <TextInput
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder="282001"
                maxLength={6}
                value={commercial.pincode}
                onChange={(e) =>
                  setCommercial({ ...commercial, pincode: e.target.value })
                }
                required
              />
            </div>
            <SelectInput
              label="Business Type"
              value={commercial.businessType}
              onChange={(e) =>
                setCommercial({ ...commercial, businessType: e.target.value })
              }
              required
            >
              <option value="">Select business type</option>
              {[
                "Factory",
                "Warehouse",
                "Office",
                "Hospital",
                "School/College",
                "Other",
              ].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </SelectInput>
            <div>
              <p className="text-sm font-medium text-white/80 mb-2">
                Monthly Electricity Bill
              </p>
              <PillSelector
                options={["<₹25,000", "₹25k–1L", "₹1L–5L", ">₹5L"]}
                value={commercial.bill}
                onChange={(v) => setCommercial({ ...commercial, bill: v })}
              />
            </div>
          </>
        )}

        {/* ── Ground Mounted ── */}
        {activeTab === "ground" && (
          <>
            <TextInput
              label="Full Name"
              type="text"
              placeholder="Your full name"
              value={ground.name}
              onChange={(e) =>
                setGround({ ...ground, name: e.target.value })
              }
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PhoneInput
                value={ground.whatsapp}
                onChange={(v) => setGround({ ...ground, whatsapp: v })}
              />
              <TextInput
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder="282001"
                maxLength={6}
                value={ground.pincode}
                onChange={(e) =>
                  setGround({ ...ground, pincode: e.target.value })
                }
                required
              />
            </div>
            <div>
              <p className="text-sm font-medium text-white/80 mb-2">
                Land Available
              </p>
              <PillSelector
                options={["<1 Acre", "1–5 Acres", "5–20 Acres", ">20 Acres"]}
                value={ground.land}
                onChange={(v) => setGround({ ...ground, land: v })}
              />
            </div>
            <SelectInput
              label="State"
              value={ground.state}
              onChange={(e) =>
                setGround({ ...ground, state: e.target.value })
              }
              required
            >
              <option value="">Select state</option>
              {[
                "Andhra Pradesh",
                "Arunachal Pradesh",
                "Assam",
                "Bihar",
                "Chhattisgarh",
                "Goa",
                "Gujarat",
                "Haryana",
                "Himachal Pradesh",
                "Jharkhand",
                "Karnataka",
                "Kerala",
                "Madhya Pradesh",
                "Maharashtra",
                "Manipur",
                "Meghalaya",
                "Mizoram",
                "Nagaland",
                "Odisha",
                "Punjab",
                "Rajasthan",
                "Sikkim",
                "Tamil Nadu",
                "Telangana",
                "Tripura",
                "Uttar Pradesh",
                "Uttarakhand",
                "West Bengal",
                "Andaman & Nicobar Islands",
                "Chandigarh",
                "Dadra & Nagar Haveli",
                "Delhi",
                "Jammu & Kashmir",
                "Ladakh",
                "Lakshadweep",
                "Puducherry",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </SelectInput>
          </>
        )}

        <button
          type="submit"
          className="w-full bg-accent text-dark font-semibold py-3 rounded text-sm hover:bg-accent/90 transition-colors mt-2"
        >
          Get My Free Quote →
        </button>
      </form>
    </div>
  );
}
