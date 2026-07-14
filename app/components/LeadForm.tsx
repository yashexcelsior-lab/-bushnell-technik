"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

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
  id,
  ...props
}: { label: string; id?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-white/80 mb-1.5"
      >
        {label}
      </label>
      <input
        id={id}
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
      <label
        htmlFor="phone"
        className="block text-sm font-medium text-white/80 mb-1.5"
      >
        Phone Number / WhatsApp Number
      </label>
      <div className="flex">
        <span className="bg-white/10 border border-white/20 border-r-0 text-white/50 px-3 py-2.5 rounded-l text-sm select-none">
          +91
        </span>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          placeholder="98765 43210"
          maxLength={10}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          autoComplete="off"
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

const WEBHOOK_URL = process.env.NEXT_PUBLIC_WEBHOOK_URL!;

const tabs: { id: Tab; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial & Industrial" },
  { id: "ground", label: "Ground Mounted" },
];

interface LeadFormProps {
  source?: string;
  defaultPincode?: string;
}

const SUBMISSION_KEY = 'bushnell_submitted';
const SUBMISSION_EXPIRY_MS = 24 * 60 * 60 * 1000;

function LeadFormInner({ source = "home-page", defaultPincode }: LeadFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const utmTerm = searchParams.get('utm_term') || '';

  const cityFromSource: Record<string, string> = {
    "agra-landing": "Agra",
    "aligarh-landing": "Aligarh",
    "firozabad-landing": "Firozabad",
    "hathras-landing": "Hathras",
    "mathura-landing": "Mathura",
    "indore-landing": "Indore",
    "dehradun-landing": "Dehradun",
  };
  const city = cityFromSource[source] ?? "Unknown";
  const [activeTab, setActiveTab] = useState<Tab>("residential");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [error, setError] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState<string | null>(null);

  const [residential, setResidential] = useState<ResidentialData>({
    name: "",
    whatsapp: "",
    pincode: defaultPincode ?? "282001",
    bill: "",
  });
  const [commercial, setCommercial] = useState<CommercialData>({
    name: "",
    whatsapp: "",
    pincode: defaultPincode ?? "282001",
    businessType: "",
    bill: "",
  });
  const [ground, setGround] = useState<GroundData>({
    name: "",
    whatsapp: "",
    pincode: defaultPincode ?? "282001",
    land: "",
    state: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SUBMISSION_KEY);
      if (raw) {
        const { phone, ts } = JSON.parse(raw) as { phone: string; ts: number };
        if (Date.now() - ts < SUBMISSION_EXPIRY_MS) {
          setSubmittedPhone(phone);
        } else {
          localStorage.removeItem(SUBMISSION_KEY);
        }
      }
    } catch { /* ignore corrupt or unavailable storage */ }
  }, []);

  const currentPhone =
    activeTab === "residential" ? residential.whatsapp
    : activeTab === "commercial" ? commercial.whatsapp
    : ground.whatsapp;

  const isAlreadySubmitted = submittedPhone !== null && currentPhone === submittedPhone && currentPhone !== "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading || cooldown || isAlreadySubmitted) return;
    setLoading(true);
    setCooldown(true);
    setTimeout(() => setCooldown(false), 5000);
    setError("");

    const phone =
      activeTab === "residential"
        ? residential.whatsapp
        : activeTab === "commercial"
          ? commercial.whatsapp
          : ground.whatsapp;

    const validPhone = /^[6-9]\d{9}$/;
    if (!validPhone.test(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      setLoading(false);
      return;
    }

    const submissionId = crypto.randomUUID();

    const data =
      activeTab === "residential"
        ? { type: "Residential", ...residential }
        : activeTab === "commercial"
          ? { type: "Commercial & Industrial", ...commercial }
          : { type: "Ground Mounted", ...ground };

    void fetch(WEBHOOK_URL, {
      method: "POST",
      body: JSON.stringify({
        ...data,
        city,
        source,
        utm_keyword: utmTerm,
        leadId: submissionId,
        submittedAt: new Date().toISOString(),
      }),
      keepalive: true,
      redirect: "follow",
    }).catch(console.error);

    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "form_submit", {
        event_category: "Lead",
        event_label: source,
        value: 1,
      });
    }

    try {
      localStorage.setItem(SUBMISSION_KEY, JSON.stringify({ phone, ts: Date.now() }));
      setSubmittedPhone(phone);
    } catch { /* ignore private/incognito storage errors */ }

    const thankYouPath = source === 'agra-landing' ? '/agra/thank-you' : '/thank-you';
    router.push(`${thankYouPath}?source=${encodeURIComponent(source)}`);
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
            className={`flex-1 min-w-0 py-2 px-2 rounded text-sm font-medium transition-colors text-center ${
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
              id="name"
              label="Full Name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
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
                id="pincode"
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder={defaultPincode ?? "282001"}
                maxLength={6}
                value={residential.pincode}
                onChange={(e) =>
                  setResidential({ ...residential, pincode: e.target.value })
                }
                required
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
            <div>
              <label
                htmlFor="bill"
                className="block text-sm font-medium text-white/80 mb-2"
              >
                Monthly Electricity Bill
              </label>
              <div id="bill">
                <PillSelector
                  options={["<₹1,500", "₹1.5k–2.5k", "₹2.5k–4k", "₹4k–8k", ">₹8,000"]}
                  value={residential.bill}
                  onChange={(v) => setResidential({ ...residential, bill: v })}
                />
              </div>
            </div>
          </>
        )}

        {/* ── Commercial & Industrial ── */}
        {activeTab === "commercial" && (
          <>
            <TextInput
              id="name"
              label="Full Name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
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
                id="pincode"
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder={defaultPincode ?? "282001"}
                maxLength={6}
                value={commercial.pincode}
                onChange={(e) =>
                  setCommercial({ ...commercial, pincode: e.target.value })
                }
                required
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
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
              <label
                htmlFor="bill"
                className="block text-sm font-medium text-white/80 mb-2"
              >
                Monthly Electricity Bill
              </label>
              <div id="bill">
                <PillSelector
                  options={["<₹25,000", "₹25k–1L", "₹1L–5L", ">₹5L"]}
                  value={commercial.bill}
                  onChange={(v) => setCommercial({ ...commercial, bill: v })}
                />
              </div>
            </div>
          </>
        )}

        {/* ── Ground Mounted ── */}
        {activeTab === "ground" && (
          <>
            <TextInput
              id="name"
              label="Full Name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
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
                id="pincode"
                label="Pin Code"
                type="text"
                inputMode="numeric"
                placeholder={defaultPincode ?? "282001"}
                maxLength={6}
                value={ground.pincode}
                onChange={(e) =>
                  setGround({ ...ground, pincode: e.target.value })
                }
                required
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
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

        {isAlreadySubmitted && (
          <p className="text-yellow-400 text-xs text-center">
            You&apos;ve already submitted. Our team will call you shortly.
          </p>
        )}
        <button
          type="submit"
          disabled={loading || cooldown || isAlreadySubmitted}
          className="w-full bg-accent text-dark font-semibold py-3 rounded text-sm hover:bg-accent/90 transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : isAlreadySubmitted ? "Already Submitted" : source === "agra-landing" ? "Book My Free Site Visit" : "Send My Request →"}
        </button>
      </form>
      {source === "agra-landing" && (
        <p className="text-center text-white/60 text-xs mt-3">
          Our team will call you within 2 hours.
        </p>
      )}
      {source === "agra-landing" && (
        <p className="text-center text-white/50 text-xs mt-1">
          Your details are safe with us and will only be used to schedule your free site visit.
        </p>
      )}
    </div>
  );
}

export default function LeadForm(props: LeadFormProps) {
  return (
    <Suspense>
      <LeadFormInner {...props} />
    </Suspense>
  );
}
