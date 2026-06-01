import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Bushnell Technik LLP",
  description: "Privacy Policy for Bushnell Technik LLP - Bushnell Renewables",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-dark">Privacy Policy</h1>
        <p className="text-gray-700 leading-relaxed mt-2">Last updated May 20, 2026</p>

        <p className="text-gray-700 leading-relaxed mt-6">
          This Privacy Notice for Bushnell Technik LLP (doing business as Bushnell Renewables)
          describes how and why we might access, collect, store, use, and/or share your personal
          information when you use our services, including when you visit our website at{" "}
          <Link href="https://www.bushnellrenewables.com" className="text-primary hover:underline">
            https://www.bushnellrenewables.com
          </Link>
          .
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">Summary of Key Points</h2>
        <div className="text-gray-700 leading-relaxed space-y-3">
          <p>
            <strong>What personal information do we process?</strong> When you visit, use, or
            navigate our Services, we may process personal information depending on how you interact
            with us and the Services, the choices you make, and the products and features you use.
          </p>
          <p>
            <strong>Do we process any sensitive personal information?</strong> We do not process
            sensitive personal information.
          </p>
          <p>
            <strong>Do we collect any information from third parties?</strong> We do not collect any
            information from third parties.
          </p>
          <p>
            <strong>How do we process your information?</strong> We process your information to
            provide, improve, and administer our Services, communicate with you, for security and
            fraud prevention, and to comply with law.
          </p>
          <p>
            <strong>What are your rights?</strong> Depending on where you are located
            geographically, the applicable privacy law may mean you have certain rights regarding
            your personal information.
          </p>
        </div>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">1. What Information Do We Collect?</h2>
        <div className="text-gray-700 leading-relaxed space-y-3">
          <p>
            <strong>Personal information you disclose to us:</strong> We collect personal
            information that you voluntarily provide to us when you express an interest in obtaining
            information about us or our products and Services. The personal information we collect
            may include: names, phone numbers, email addresses, pincode.
          </p>
          <p>
            <strong>Sensitive Information:</strong> We do not process sensitive information.
          </p>
          <p>
            <strong>Information automatically collected:</strong> We automatically collect certain
            information when you visit, use, or navigate the Services. This information does not
            reveal your specific identity but may include device and usage information, such as your
            IP address, browser and device characteristics, operating system, language preferences,
            referring URLs, device name, country, location, and other technical information.
          </p>
        </div>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">2. How Do We Process Your Information?</h2>
        <p className="text-gray-700 leading-relaxed">
          We process your personal information for a variety of reasons, including:
        </p>
        <ul className="list-disc list-inside text-gray-700 leading-relaxed mt-2 space-y-1">
          <li>To respond to user inquiries and offer support to users</li>
          <li>To request feedback</li>
          <li>To post testimonials</li>
          <li>To evaluate and improve our Services, products, marketing, and your experience</li>
        </ul>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          3. When and With Whom Do We Share Your Personal Information?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We may share information in specific situations: <strong>Business Transfers</strong> — We
          may share or transfer your information in connection with, or during negotiations of, any
          merger, sale of company assets, financing, or acquisition of all or a portion of our
          business to another company.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          4. Do We Use Cookies and Other Tracking Technologies?
        </h2>
        <div className="text-gray-700 leading-relaxed space-y-3">
          <p>
            We may use cookies and similar tracking technologies (like web beacons and pixels) to
            gather information when you interact with our Services. Some online tracking technologies
            help us maintain the security of our Services, prevent crashes, fix bugs, save your
            preferences, and assist with basic site functions.
          </p>
          <p>
            <strong>Google Analytics:</strong> We may share your information with Google Analytics
            to track and analyse the use of the Services. To opt out of being tracked by Google
            Analytics across the Services, visit{" "}
            <Link
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://tools.google.com/dlpage/gaoptout
            </Link>
            .
          </p>
        </div>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          5. How Long Do We Keep Your Information?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We will only keep your personal information for as long as it is necessary for the
          purposes set out in this Privacy Notice, unless a longer retention period is required or
          permitted by law.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          6. Do We Collect Information from Minors?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We do not knowingly collect, solicit data from, or market to children under 18 years of
          age. If you become aware of any data we may have collected from children under age 18,
          please contact us at{" "}
          <a href="mailto:bushnellrenewables@gmail.com" className="text-primary hover:underline">
            bushnellrenewables@gmail.com
          </a>
          .
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">7. What Are Your Privacy Rights?</h2>
        <p className="text-gray-700 leading-relaxed">
          You may review, change, or terminate your account at any time. If you have questions or
          comments about your privacy rights, you may email us at{" "}
          <a href="mailto:bushnellrenewables@gmail.com" className="text-primary hover:underline">
            bushnellrenewables@gmail.com
          </a>
          .
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          8. Controls for Do-Not-Track Features
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Most web browsers and some mobile operating systems include a Do-Not-Track (DNT) feature.
          At this stage, no uniform technology standard for recognising and implementing DNT signals
          has been finalised. As such, we do not currently respond to DNT browser signals.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">9. Google Analytics</h2>
        <p className="text-gray-700 leading-relaxed">
          We use Google Analytics to collect anonymous data about how visitors use our website. This
          includes pages visited, time spent on pages, and general location data. This data helps us
          improve our website and services. Google Analytics uses cookies to collect this
          information. You can opt out of Google Analytics tracking by installing the Google
          Analytics opt-out browser add-on available at{" "}
          <Link
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            https://tools.google.com/dlpage/gaoptout
          </Link>
          .
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          10. Do We Make Updates to This Notice?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          We may update this Privacy Notice from time to time. The updated version will be indicated
          by an updated date at the top of this Privacy Notice.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          11. How Can You Contact Us About This Notice?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          If you have questions or comments about this notice, you may email us at{" "}
          <a href="mailto:bushnellrenewables@gmail.com" className="text-primary hover:underline">
            bushnellrenewables@gmail.com
          </a>{" "}
          or contact us by post at:
        </p>
        <address className="not-italic text-gray-700 leading-relaxed mt-3">
          Bushnell Technik LLP
          <br />
          Near Parhlad Nagar
          <br />
          Ahmedabad, Gujarat 380015
          <br />
          India
        </address>

        <h2 className="text-xl font-bold mt-8 mb-3 text-dark">
          12. How Can You Review, Update, or Delete the Data We Collect from You?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Based on the applicable laws of your country, you may have the right to request access to
          the personal information we collect from you, details about how we have processed it,
          correct inaccuracies, or delete it. To request to review, update, or delete your personal
          information, please contact us at{" "}
          <a href="mailto:bushnellrenewables@gmail.com" className="text-primary hover:underline">
            bushnellrenewables@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
