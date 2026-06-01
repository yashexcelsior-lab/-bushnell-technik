import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy | Bushnell Technik LLP",
  description: "Cookie policy for Bushnell Technik LLP — Solar EPC company.",
  robots: { index: false, follow: false },
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-dark">Cookie Policy</h1>
        <p className="text-gray-700 leading-relaxed mt-2">Last updated June 2026</p>

        <p className="text-gray-700 leading-relaxed mt-6">
          Bushnell Technik LLP (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates the website bushnellrenewables.com.
          This Cookie Policy explains what cookies are, how we use them, and your choices regarding
          cookies.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">1. What Are Cookies?</h2>
        <p className="text-gray-700 leading-relaxed">
          Cookies are small text files placed on your device when you visit a website. They are
          widely used to make websites work efficiently and to provide information to website owners.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">2. Cookies We Use</h2>
        <p className="text-gray-700 leading-relaxed">
          We use the following cookies on bushnellrenewables.com:
        </p>

        <h3 className="text-lg font-semibold mt-6 mb-2 text-dark">Google Analytics (GA4)</h3>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
          <li>
            <strong>Purpose:</strong> To understand how visitors interact with our website — pages
            visited, time spent, and general location data.
          </li>
          <li>
            <strong>Type:</strong> Analytics cookie
          </li>
          <li>
            <strong>Provider:</strong> Google LLC
          </li>
          <li>
            <strong>Opt-out:</strong>{" "}
            <Link
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://tools.google.com/dlpage/gaoptout
            </Link>
          </li>
        </ul>

        <h3 className="text-lg font-semibold mt-6 mb-2 text-dark">
          Google Ads Conversion Tracking
        </h3>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
          <li>
            <strong>Purpose:</strong> To measure the effectiveness of our Google Ads campaigns by
            tracking actions taken after clicking an ad.
          </li>
          <li>
            <strong>Type:</strong> Marketing cookie
          </li>
          <li>
            <strong>Provider:</strong> Google LLC
          </li>
          <li>
            <strong>Opt-out:</strong>{" "}
            <Link
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://adssettings.google.com
            </Link>
          </li>
        </ul>

        <h3 className="text-lg font-semibold mt-6 mb-2 text-dark">Vercel Analytics</h3>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
          <li>
            <strong>Purpose:</strong> To monitor website performance and visitor behaviour to
            improve our website experience.
          </li>
          <li>
            <strong>Type:</strong> Analytics cookie
          </li>
          <li>
            <strong>Provider:</strong> Vercel Inc.
          </li>
        </ul>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">3. We Do Not Use</h2>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
          <li>Session cookies that store personal data</li>
          <li>Third-party advertising cookies (except Google Ads)</li>
          <li>Social media tracking cookies</li>
        </ul>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">4. Your Choices</h2>
        <p className="text-gray-700 leading-relaxed">
          Most web browsers allow you to control cookies through browser settings. You can:
        </p>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed mt-2 space-y-1">
          <li>Block all cookies via your browser settings</li>
          <li>Delete existing cookies from your browser</li>
          <li>Set your browser to notify you when cookies are placed</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-3">
          Note: Blocking cookies may affect the functionality of some features on our website.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">5. Changes to This Policy</h2>
        <p className="text-gray-700 leading-relaxed">
          We may update this Cookie Policy from time to time. The updated version will be indicated
          by an updated date at the top of this page.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">6. Contact Us</h2>
        <p className="text-gray-700 leading-relaxed">
          If you have questions about our use of cookies, please contact us at:
        </p>
        <address className="not-italic text-gray-700 leading-relaxed mt-3">
          Bushnell Technik LLP
          <br />
          B-1006 Titanium City Center,
          <br />
          Near Sachin Tower, 100ft Road,
          <br />
          Satellite, Ahmedabad, Gujarat 380015
          <br />
          Email:{" "}
          <a href="mailto:bushnellrenewables@gmail.com" className="text-primary hover:underline">
            bushnellrenewables@gmail.com
          </a>
        </address>
      </div>
    </div>
  );
}
