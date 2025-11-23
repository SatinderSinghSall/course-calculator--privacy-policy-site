export const metadata = {
  title: "Privacy Policy — Course Calculator",
  description: "Official privacy policy for the Course Calculator mobile app.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-gray-100 min-h-screen py-10 px-4">
      <section className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-8 md:p-10 leading-relaxed">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Privacy Policy — Course Calculator
          </h1>
          <p className="text-gray-500">
            <strong>Last updated:</strong> November 24, 2025
          </p>
          <p className="text-gray-500">
            <strong>Developer:</strong> Satinder Singh Sall
          </p>
        </header>

        <article className="space-y-10">
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              1. Introduction
            </h2>
            <p className="text-gray-700">
              Course Calculator (“we”, “our”, “us”) respects your privacy. This
              Policy explains how the Course Calculator mobile application
              (“App”) handles user data. By using the App, you agree to the
              practices described here.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              2. Information We Do Not Collect
            </h2>
            <p className="text-gray-700 mb-2">
              We do not collect, store, or share any personal information or
              user data. Specifically:
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>No name, email address, or phone number</li>
              <li>No authentication or account information</li>
              <li>No academic records linked to identity</li>
              <li>No analytics or tracking identifiers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              3. Information Processed Locally
            </h2>
            <p className="text-gray-700">
              When you enter values (CGPA, percentage, marks, grade points),
              they are processed only on your device. We do not transmit any
              information to servers or third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              4. Internet Access
            </h2>
            <p className="text-gray-700 mb-2">
              The App does not require an internet connection for core
              calculations. Internet may be used only:
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>For app updates delivered via Google Play Store</li>
              <li>For external links voluntarily opened by the user</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              5. Third-Party Services
            </h2>
            <p className="text-gray-700 mb-2">
              Course Calculator does not use:
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Advertising networks</li>
              <li>Analytics or crash reporting services</li>
              <li>Marketing/tracking SDKs</li>
              <li>Social login integrations</li>
              <li>Payment processing services</li>
            </ul>
            <p className="text-gray-700">
              No external third parties receive any data from your use of the
              App.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              6. Children's Privacy
            </h2>
            <p className="text-gray-700">
              The App is intended for users aged 13 and above. We do not
              knowingly collect information from children. If a child under 13
              provides any information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              7. Security
            </h2>
            <p className="text-gray-700">
              Because no user data is stored or transmitted, there is no
              sensitive information at risk. All calculations are processed on
              your device only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              8. Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700">
              We may update this Privacy Policy in the future. Updates will
              appear at this page and include the revised date at the top.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              9. Contact Us
            </h2>
            <p className="text-gray-700 mb-2">
              If you have questions about this Privacy Policy or the App,
              contact:
            </p>
            <p className="text-blue-600 underline">
              📧 Email: satindersinghsall111@gmail.com
            </p>
          </section>
        </article>

        <footer className="mt-14 text-sm text-gray-500 border-t pt-5">
          This Privacy Policy applies exclusively to the Course Calculator
          mobile application.
        </footer>
      </section>
    </main>
  );
}
