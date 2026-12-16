import Hero from "@/components/common/hero";
import BodyText from "@/components/typography/BodyText";
import HeadingText from "@/components/typography/headingText";
import BlogToc from "@/features/blogs/components/BlogToc";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { getAbsoluteUrl } from "@/lib/url";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Code3 Innovative Solutions collects, uses, processes, and protects personal information through our website, advertising campaigns, lead forms, and professional development services.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy",
    description:
      "How Code3IS collects, uses, and protects your personal information across our website, services, and advertising platforms.",
    url: `${SITE_URL}/privacy-policy`,
    type: "website",
    images: [
      {
        url: getAbsoluteUrl("/og/og-default.png"),
        width: 1200,
        height: 630,
        alt: "Code3IS Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description:
      "How Code3IS collects, uses, and protects your personal information.",
    images: [getAbsoluteUrl("/og/og-default.png")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: `${SITE_URL}/privacy-policy`,
    },
  ],
};

export default function PrivacyPolicyPage() {
  const headings = [
    { id: "section-1", text: "1. Introduction", tag: "h2" },
    { id: "section-2", text: "2. Definitions", tag: "h2" },
    {
      id: "section-3",
      text: "3. Information We Collect",
      tag: "h2",
    },
    {
      id: "section-4",
      text: "4. How We Use Information",
      tag: "h2",
    },
    {
      id: "section-5",
      text: "5. Legal Basis for Processing",
      tag: "h2",
    },
    {
      id: "section-6",
      text: "6. Cookies & Tracking Technologies",
      tag: "h2",
    },
    { id: "section-7", text: "7. Google Analytics", tag: "h2" },
    { id: "section-8", text: "8. Embedded Content", tag: "h2" },
    {
      id: "section-9",
      text: "9. Third-Party Services",
      tag: "h2",
    },
    {
      id: "section-9-1",
      text: "9.1 Meta Lead Ads and Instant Forms",
      tag: "h3",
    },
    { id: "section-10", text: "10. Data Sharing", tag: "h2" },
    { id: "section-11", text: "11. Data Retention", tag: "h2" },
    { id: "section-12", text: "12. Data Security", tag: "h2" },
    {
      id: "section-13",
      text: "13. International Data Transfers",
      tag: "h2",
    },
    {
      id: "section-14",
      text: "14. Children's Privacy",
      tag: "h2",
    },
    { id: "section-15", text: "15. Your Rights", tag: "h2" },
    {
      id: "section-16",
      text: "16. Marketing Communications",
      tag: "h2",
    },
    {
      id: "section-17",
      text: "17. Links to Third-Party Websites",
      tag: "h2",
    },
    {
      id: "section-18",
      text: "18. Changes to this Privacy Policy",
      tag: "h2",
    },
    {
      id: "section-19",
      text: "19. Contact Information",
      tag: "h2",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <Hero
        title={
          <>
            Privacy{" "}
            <span className="text-highlight-text-color font-bold">Policy</span>
          </>
        }
        subtitle={
          <>
            <strong>Effective Date:</strong> 17/07/2026
            {" | "}
            <strong>Last Updated:</strong> 16/12/2026
          </>
        }
        subTitleClass="text-sm text-gray-500 mb-8"
        buttons={{
          firstButton: { href: "", disabled: true },
          secondButton: { href: "", disabled: true },
        }}
      />

      <div className="max-w-max mx-auto px-x py-y flex gap-10">
        <BlogToc headings={headings} className="hidden md:block w-[25%]" />

        <div className="space-y-6 flex-1">
          {/* Section 1: Introduction */}
          <div id="section-1">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              1. Introduction
            </HeadingText>
            <BodyText>
              Welcome to Code3 Innovative Solutions Pvt. Ltd.
              (&quot;Code3is&quot;, &quot;we&quot;, &quot;our&quot;, or
              &quot;us&quot;). We respect your privacy and are committed to
              protecting your personal data. This Privacy Policy outlines how we
              collect, use, process, and safeguard your information when you
              visit our website (https://www.code3is.com/), interact with our
              advertisements, submit business enquiries or lead generation
              forms, and engage with our web development, branding, performance
              marketing, white-label development, and outsourcing services. This
              Privacy Policy also applies to information submitted through
              Facebook and Instagram Instant Forms and Meta Lead Ads.
            </BodyText>
          </div>

          {/* Section 2: Definitions */}
          <div id="section-2">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              2. Definitions
            </HeadingText>

            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Company:</strong> Code3 Innovative Solutions Pvt. Ltd.
              </li>

              <li>
                <strong>Website:</strong> https://www.code3is.com/
              </li>

              <li>
                <strong>User/You:</strong> Any individual or business entity
                accessing our Website, interacting with our advertisements,
                submitting an enquiry, or using our services.
              </li>

              <li>
                <strong>Personal Data:</strong> Any information relating to an
                identified or identifiable natural person.
              </li>

              <li>
                <strong>Lead Information:</strong> Contact details, business
                information, and qualification responses voluntarily submitted
                through enquiry forms or advertising lead forms.
              </li>

              <li>
                <strong>Third-Party Services:</strong> External platforms,
                applications, and service providers used for advertising,
                analytics, hosting, communications, and business operations.
              </li>
            </ul>
          </div>

          {/* Section 3: Information We Collect */}
          <div id="section-3">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              3. Information We Collect
            </HeadingText>
            <ul className="list-disc pl-6 space-y-1 ">
              <li>
                <strong>Personal Information:</strong> Name, email address,
                phone number, company name, and company website when you
                voluntarily provide them to us.
              </li>
              <li>
                <strong>Contact Form Information:</strong> Details submitted via
                our &quot;Start A Project&quot; or contact forms.
              </li>
              <li>
                <strong>Business Enquiries:</strong> Information related to your
                business requirements, existing systems, and project goals.
              </li>
              <li>
                <strong>Advertising and Lead Form Information:</strong>{" "}
                Information voluntarily submitted through advertising campaigns,
                including Meta Lead Ads, Facebook Instant Forms, and Instagram
                Instant Forms.
              </li>
              <li>
                <strong>Lead Qualification Information:</strong> Information
                regarding your service requirements, estimated project budget,
                project timeline, business role, development outsourcing
                requirements, monthly project volume, and partnership
                preferences.
              </li>
              <li>
                <strong>Communication Information:</strong> Information shared
                during business enquiries and communications through email,
                telephone, WhatsApp, or other communication channels.
              </li>
              <li>
                <strong>Technical Information:</strong> IP address, browser
                type, operating system, and Internet Service Provider (ISP).
              </li>
              <li>
                <strong>Device Information:</strong> Device type, screen
                resolution, and unique device identifiers.
              </li>
              <li>
                <strong>Cookies:</strong> Small data files stored on your device
                that track usage patterns.
              </li>
              <li>
                <strong>Analytics Data:</strong> Navigational data, page views,
                and clickstream data.
              </li>
            </ul>
          </div>

          {/* Section 4: How We Use Information */}
          <div id="section-4">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              4. How We Use Information
            </HeadingText>
            <ul className="list-disc pl-6 space-y-1 ">
              <li>Respond to project enquiries and provide quotations.</li>
              <li>
                Deliver web development, branding, and marketing services.
              </li>
              <li>
                Evaluate project requirements, estimated budgets, timelines, and
                the suitability of our services.
              </li>
              <li>
                Discuss white-label development, outsourcing, and technology
                partnership opportunities.
              </li>
              <li>
                Contact prospective clients regarding their submitted enquiries
                through email, telephone, or WhatsApp, subject to applicable
                consent and communication requirements.
              </li>
              <li>
                Schedule consultations, provide proposals, and conduct relevant
                business follow-ups.
              </li>
              <li>
                Manage prospective client relationships and evaluate the
                effectiveness of advertising and lead generation campaigns.
              </li>
              <li>
                Improve website functionality, design, and user experience.
              </li>
              <li>Analyze traffic and user interactions.</li>
              <li>
                Communicate updates or promotional material (with consent).
              </li>
              <li>
                Prevent fraud, ensure security, and comply with legal
                obligations.
              </li>
            </ul>
          </div>

          {/* Section 5: Legal Basis for Processing */}
          <div id="section-5">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              5. Legal Basis for Processing
            </HeadingText>

            <BodyText>
              We process personal information in accordance with applicable data
              protection laws. Depending on the jurisdiction and circumstances,
              the applicable grounds for processing may include:
            </BodyText>

            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Consent:</strong> Where you have provided valid consent
                for a specified purpose.
              </li>

              <li>
                <strong>Contractual Necessity:</strong> Where recognized by
                applicable law, processing necessary to fulfill a contract or
                take steps requested by you before entering into a contract.
              </li>

              <li>
                <strong>Voluntarily Provided Information:</strong> Where
                permitted by applicable law, processing information voluntarily
                provided by you for a specified purpose, such as responding to
                your business enquiry.
              </li>

              <li>
                <strong>Legal Obligations:</strong> Processing necessary to
                comply with applicable legal or regulatory requirements.
              </li>

              <li>
                <strong>Other Permitted Grounds:</strong> Processing for other
                purposes expressly permitted under applicable data protection
                laws.
              </li>
            </ul>
          </div>

          {/* Section 6: Cookies & Tracking Technologies */}
          <div id="section-6">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              6. Cookies &amp; Tracking Technologies
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                Our Website may use cookies and similar tracking technologies to
                enhance user experience, understand website usage, and measure
                performance.
              </BodyText>

              <BodyText>
                You can control cookie preferences through your browser settings
                or available consent controls. Disabling certain cookies may
                affect your ability to use some features of our Website.
              </BodyText>

              <BodyText>
                Where required by applicable law, we will obtain appropriate
                consent before using non-essential cookies or tracking
                technologies.
              </BodyText>
            </div>
          </div>

          {/* Section 7: Google Analytics */}
          <div id="section-7">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              7. Google Analytics
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                We may use Google Analytics to monitor and analyze website
                traffic and user interactions. Google Analytics may process
                technical information, device information, and website usage
                data.
              </BodyText>

              <BodyText>
                You can learn more about how Google processes information by
                reviewing the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-highlight-text-color underline"
                >
                  Google Privacy Policy
                </a>
                .
              </BodyText>

              <BodyText>
                You may also opt out of Google Analytics tracking using the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-highlight-text-color underline"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                , where supported.
              </BodyText>
            </div>
          </div>

          {/* Section 8: Embedded Content */}
          <div id="section-8">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              8. Embedded Content
            </HeadingText>

            <BodyText>
              Articles or portfolios on this Website may include embedded
              content, such as videos, images, maps, or case studies. Embedded
              content from other websites may behave as if the visitor has
              visited the other website. These third-party websites may collect
              data, use cookies, and monitor your interactions in accordance
              with their own privacy policies.
            </BodyText>
          </div>

          {/* Section 9: Third-Party Services */}
          <div id="section-9">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              9. Third-Party Services
            </HeadingText>
            <BodyText>
              We may utilize third-party service providers for hosting,
              automation, analytics, advertising, business communications, and
              lead management, including Meta and Google Ads platforms. We may
              use Meta Lead Ads and Facebook and Instagram Instant Forms to
              collect business enquiries from prospective clients, businesses,
              agencies, and technology partners. When you voluntarily submit an
              Instant Form, we may receive your contact information, business
              details, and responses to lead qualification questions. This
              information is used to assess your requirements, provide
              quotations, discuss development or white-label partnership
              opportunities, and follow up regarding your submitted enquiry.
              Lead information may be stored in authorized business systems,
              spreadsheets, or customer relationship management tools. We do not
              sell, trade, or rent personal information collected through
              advertising lead forms. Access to this information is limited to
              authorized personnel and service providers who require it for the
              purposes described in this Privacy Policy. Third-party service
              providers processing information on our behalf are subject to
              applicable contractual and data protection requirements. Meta and
              other advertising platforms may also independently process your
              information in accordance with their own privacy policies.
              Meta&apos;s Privacy Policy is available at
              https://www.facebook.com/privacy/policy/.
            </BodyText>
          </div>

          {/* Section 10: Data Sharing */}
          <div id="section-10">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              10. Data Sharing
            </HeadingText>

            <BodyText>
              We do not sell, trade, or rent your personal information. We may
              share your information only where necessary and permitted by
              applicable law, including:
            </BodyText>

            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                With authorized employees and representatives responsible for
                responding to business enquiries and delivering our services.
              </li>

              <li>
                With trusted third-party service providers operating on our
                behalf, including hosting, communication, and lead management
                providers.
              </li>

              <li>
                With professional advisers where necessary for legal, financial,
                or business purposes.
              </li>

              <li>
                To comply with a legal obligation, court order, or regulatory
                requirement.
              </li>

              <li>
                In the event of a merger, acquisition, business restructuring,
                or asset sale, subject to applicable data protection
                requirements.
              </li>

              <li>
                With other parties where you have provided valid consent or
                where disclosure is otherwise permitted by applicable law.
              </li>
            </ul>
          </div>

          {/* Section 11: Data Retention */}
          <div id="section-11">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              11. Data Retention
            </HeadingText>
            <BodyText>
              We retain your Personal Data only for as long as necessary to
              fulfill the purposes outlined in this Privacy Policy, including
              resolving disputes, providing services, and complying with legal
              obligations. Information collected through advertising campaigns
              and Instant Forms may be retained while evaluating project
              requirements, responding to enquiries, communicating with
              prospective clients, or pursuing relevant business opportunities.
              When personal information is no longer required, we take
              reasonable steps to securely delete or anonymize it, subject to
              applicable legal and contractual retention requirements.
            </BodyText>
          </div>

          {/* Section 12: Data Security */}
          <div id="section-12">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              12. Data Security
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                We take reasonable technical and organizational measures to
                protect personal information from unauthorized access,
                alteration, disclosure, misuse, loss, or destruction.
              </BodyText>

              <BodyText>
                Access to personal information, including information collected
                through advertising lead forms, is restricted to authorized
                personnel and service providers who require access for the
                purposes described in this Privacy Policy.
              </BodyText>

              <BodyText>
                However, no method of internet transmission or electronic
                storage is completely secure, and we cannot guarantee absolute
                security.
              </BodyText>
            </div>
          </div>

          {/* Section 13: International Data Transfers */}
          <div id="section-13">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              13. International Data Transfers
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                Your information may be processed, transferred to, or stored on
                servers located outside your state, province, or country,
                including locations where our third-party service providers
                operate.
              </BodyText>

              <BodyText>
                Data protection laws in these locations may differ from those
                applicable in your jurisdiction.
              </BodyText>

              <BodyText>
                Where international transfers of personal information occur, we
                will take reasonable steps to ensure that such transfers comply
                with applicable data protection requirements, including any
                required safeguards or restrictions.
              </BodyText>
            </div>
          </div>

          {/* Section 14: Children's Privacy */}
          <div id="section-14">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              14. Children&apos;s Privacy
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                Our Website, advertising campaigns, lead generation forms, and
                professional services are intended for a business-to-business
                audience and are not directed at individuals under the age of
                18.
              </BodyText>

              <BodyText>
                We do not knowingly collect personal information from children.
                If we become aware that personal information has been collected
                from a child without any legally required authorization, we will
                take appropriate steps to delete such information.
              </BodyText>

              <BodyText>
                If you believe that a child has provided personal information to
                us, please contact us using the details provided in this Privacy
                Policy.
              </BodyText>
            </div>
          </div>

          {/* Section 15: Your Rights */}
          <div id="section-15">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              15. Your Rights
            </HeadingText>
            <BodyText>
              Depending on your jurisdiction, you may have the right to:
            </BodyText>
            <ul className="list-disc pl-6 space-y-1 mt-2 ">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Opt-out of marketing communications.</li>
              <li>
                Withdraw consent where the processing of your personal
                information is based on consent.
              </li>
              <li>
                Request that we stop contacting you regarding a previously
                submitted business enquiry.
              </li>
              <li>
                Request access, correction, or deletion of information submitted
                through Facebook, Instagram, or other advertising lead forms.
              </li>
              <li>
                Raise a concern or grievance regarding the processing of your
                personal information.
              </li>
              <li>
                Exercise your applicable privacy rights by contacting us at
                contact@c3is.in.
              </li>
            </ul>
          </div>

          {/* Section 16: Marketing Communications */}
          <div id="section-16">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              16. Marketing Communications
            </HeadingText>
            <BodyText>
              When you submit a business enquiry through our Website or
              advertising lead forms, we may contact you regarding your project
              requirements, requested services, or partnership opportunities
              through email, telephone, or WhatsApp, subject to applicable
              consent and communication requirements. Submitting an enquiry does
              not automatically subscribe you to unrelated promotional
              communications. If you have opted in, we may send you newsletters
              or promotional materials regarding digital marketing, SEO, web
              development, and other professional services. You can unsubscribe
              at any time using the link provided in the emails or by contacting
              us directly at contact@c3is.in.
            </BodyText>
          </div>

          {/* Section 17: Third-Party Websites */}
          <div id="section-17">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              17. Links to Third-Party Websites
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                Our Website, advertisements, and communications may contain
                links to external websites, including client websites, social
                media platforms, and third-party service providers.
              </BodyText>

              <BodyText>
                We are not responsible for the independent privacy practices,
                security measures, or content of these third-party websites. We
                encourage you to review their respective privacy policies before
                providing personal information.
              </BodyText>
            </div>
          </div>

          {/* Section 18: Changes to Privacy Policy */}
          <div id="section-18">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              18. Changes to this Privacy Policy
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                We may update this Privacy Policy from time to time to reflect
                changes in our services, business practices, technologies, or
                applicable legal and regulatory requirements.
              </BodyText>

              <BodyText>
                Any updates will be published on this page with a revised
                &quot;Last Updated&quot; date.
              </BodyText>

              <BodyText>
                Where required by applicable law, we will provide additional
                notice of material changes or obtain renewed consent before
                processing personal information for new purposes.
              </BodyText>

              <BodyText>
                We encourage you to review this Privacy Policy periodically to
                remain informed about how we collect, use, and protect your
                information.
              </BodyText>
            </div>
          </div>

          {/* Section 19: Contact Information */}
          <div id="section-19">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              19. Contact Information
            </HeadingText>

            <BodyText>
              For any questions, concerns, grievances, consent withdrawal
              requests, or personal data access, correction, or deletion
              requests relating to this Privacy Policy, please contact us:
            </BodyText>

            <ul className="list-none space-y-2 mt-3">
              <li>
                <strong>Company:</strong> Code3 Innovative Solutions Pvt. Ltd.
              </li>

              <li>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:contact@c3is.in"
                  className="text-highlight-text-color underline"
                >
                  contact@c3is.in
                </a>
              </li>

              <li>
                <strong>Phone:</strong>{" "}
                <a
                  href="tel:+919419225147"
                  className="text-highlight-text-color underline"
                >
                  +91 9419225147
                </a>
              </li>

              <li>
                <strong>Website:</strong>{" "}
                <a
                  href="https://www.code3is.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-highlight-text-color underline"
                >
                  https://www.code3is.com/
                </a>
              </li>

              <li>
                <strong>Address:</strong> Batamaloo, Srinagar, Jammu &amp;
                Kashmir, 190009, India.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
