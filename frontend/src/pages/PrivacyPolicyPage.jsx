import { PageHero, SectionHeading } from "../components/Layout";

export function PrivacyPolicyPage() {
  return (
    <section className="page-section">
      <div className="container">
        <PageHero
          badge="Legal"
          title="Privacy Policy"
          description="Your privacy is important to us. This policy explains how CloudSoft Technology collects, uses, and protects your information."
        />
        <div className="legal-content">
          <p className="legal-updated">Last updated: May 29, 2026</p>

          <SectionHeading label="1" title="Information We Collect" />
          <p>We collect information you provide directly to us, such as when you fill out a contact form, apply for a job, subscribe to our newsletter, or communicate with us. This information may include:</p>
          <ul>
            <li>Name, email address, phone number, and company name</li>
            <li>Resume, portfolio links, and professional details (for job applications)</li>
            <li>Messages and inquiries submitted through our contact forms</li>
            <li>Cookies and usage data collected automatically when you browse our website</li>
          </ul>

          <SectionHeading label="2" title="How We Use Your Information" />
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Process job applications and manage our hiring pipeline</li>
            <li>Send newsletters, updates, and marketing communications (with your consent)</li>
            <li>Improve our website, products, and services</li>
            <li>Comply with legal obligations and protect our rights</li>
          </ul>

          <SectionHeading label="3" title="Cookies & Tracking" />
          <p>We use cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookies through your browser settings. Types of cookies we use:</p>
          <ul>
            <li><strong>Essential cookies</strong> — Required for the website to function properly</li>
            <li><strong>Analytics cookies</strong> — Help us understand how visitors interact with our website</li>
            <li><strong>Preference cookies</strong> — Remember your settings and preferences</li>
          </ul>

          <SectionHeading label="4" title="Data Sharing & Third Parties" />
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your data with trusted service providers who assist us in operating our website, conducting our business, or servicing you, provided they agree to keep this information confidential. We may also share information when required by law.</p>

          <SectionHeading label="5" title="Data Security" />
          <p>We implement industry-standard security measures to protect your personal information, including:</p>
          <ul>
            <li>Encrypted data transmission (HTTPS/TLS)</li>
            <li>Secure password hashing (scrypt with random salt)</li>
            <li>Role-based access controls for internal systems</li>
            <li>Regular security audits and monitoring</li>
          </ul>

          <SectionHeading label="6" title="Data Retention" />
          <p>We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. Job application data is retained for up to 2 years unless you request earlier deletion.</p>

          <SectionHeading label="7" title="Your Rights" />
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data ("right to be forgotten")</li>
            <li>Withdraw consent for marketing communications at any time</li>
            <li>Lodge a complaint with a data protection authority</li>
          </ul>

          <SectionHeading label="8" title="Children's Privacy" />
          <p>Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal information, we will take steps to delete such data.</p>

          <SectionHeading label="9" title="Changes to This Policy" />
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>

          <SectionHeading label="10" title="Contact Us" />
          <p>If you have any questions about this Privacy Policy, please contact us at:</p>
          <ul>
            <li><strong>Email:</strong> info@cloudsofttechnology.in</li>
            <li><strong>Phone:</strong> +91 9999799771</li>
            <li><strong>Address:</strong> CloudSoft Technology, City Center, 2nd Floor, Near Bansilal Chok, Hazaribagh 825301, Jharkhand, India</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
