import { PageHero, SectionHeading } from "../components/Layout";

export function TermsPage() {
  return (
    <section className="page-section">
      <div className="container">
        <PageHero
          badge="Legal"
          title="Terms of Service"
          description="Please read these terms carefully before using the CloudSoft Technology website and services."
        />
        <div className="legal-content">
          <p className="legal-updated">Last updated: May 29, 2026</p>

          <SectionHeading label="1" title="Acceptance of Terms" />
          <p>By accessing and using the CloudSoft Technology website ("Site") and services, you accept and agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our website or services.</p>

          <SectionHeading label="2" title="Description of Services" />
          <p>CloudSoft Technology provides premium digital engineering services including AI/ML product engineering, cloud and platform engineering, enterprise web development, and mobile application development. We also operate a careers portal and internal hiring management system. All services are subject to separate engagement agreements.</p>

          <SectionHeading label="3" title="User Accounts" />
          <p>Certain areas of our platform (Candidate Portal, Internal Dashboard) require account creation. You are responsible for:</p>
          <ul>
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized access</li>
            <li>Providing accurate and complete information during registration</li>
          </ul>

          <SectionHeading label="4" title="Intellectual Property" />
          <p>All content, design, graphics, logos, software code, and other materials on this website are the intellectual property of CloudSoft Technology or its licensors. You may not:</p>
          <ul>
            <li>Copy, reproduce, or distribute any content without written permission</li>
            <li>Modify, create derivative works, or reverse engineer any part of the site</li>
            <li>Use our trademarks, logos, or branding without prior authorization</li>
            <li>Scrape, mine, or extract data from the site using automated tools</li>
          </ul>

          <SectionHeading label="5" title="Acceptable Use" />
          <p>You agree not to use our website or services to:</p>
          <ul>
            <li>Violate any applicable law, regulation, or third-party rights</li>
            <li>Upload viruses, malware, or other harmful code</li>
            <li>Attempt to gain unauthorized access to our systems or networks</li>
            <li>Engage in any activity that disrupts or interferes with our services</li>
            <li>Submit false or misleading information through any form</li>
          </ul>

          <SectionHeading label="6" title="Job Applications" />
          <p>When submitting job applications through our careers portal:</p>
          <ul>
            <li>You certify that all information provided is accurate and truthful</li>
            <li>You grant us permission to store and process your application data</li>
            <li>Submission does not guarantee employment or further consideration</li>
            <li>You may withdraw your application at any time through the Candidate Portal</li>
          </ul>

          <SectionHeading label="7" title="Limitation of Liability" />
          <p>To the fullest extent permitted by law, CloudSoft Technology shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our website or services. Our total liability for any claim shall not exceed the amount paid by you (if any) for accessing our services in the 12 months preceding the claim.</p>

          <SectionHeading label="8" title="Disclaimer of Warranties" />
          <p>Our website and services are provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that the service will be uninterrupted, secure, or error-free. Case study results and metrics are specific to those engagements and do not guarantee similar outcomes.</p>

          <SectionHeading label="9" title="Indemnification" />
          <p>You agree to indemnify and hold harmless CloudSoft Technology, its directors, employees, and partners from any claims, damages, losses, or expenses arising from your violation of these terms or your use of the services.</p>

          <SectionHeading label="10" title="Governing Law" />
          <p>These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Hazaribagh, Jharkhand, India.</p>

          <SectionHeading label="11" title="Modifications" />
          <p>We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting on this page. Continued use of our website after changes constitutes acceptance of the modified terms.</p>

          <SectionHeading label="12" title="Contact Us" />
          <p>For questions about these Terms of Service, please contact:</p>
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
