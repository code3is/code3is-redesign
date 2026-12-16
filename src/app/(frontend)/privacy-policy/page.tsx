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

            <div className="space-y-3">
              <BodyText>
                Welcome to Code3 Innovative Solutions Pvt. Ltd.
                (&quot;Code3IS&quot;, &quot;we&quot;, &quot;our&quot;, or
                &quot;us&quot;). We respect your privacy and are committed to
                protecting your personal data.
              </BodyText>

              <BodyText>
                This Privacy Policy explains how we collect, use, process,
                store, and safeguard your information when you visit our website
                (https://www.code3is.com/), interact with our advertisements,
                submit enquiry or lead generation forms, or engage with our
                professional services.
              </BodyText>

              <BodyText>
                Our services include website development, website redesign,
                software development, branding, digital marketing, white-label
                development, outsourcing, and technology partnerships.
              </BodyText>

              <BodyText>
                This Privacy Policy also applies to information submitted
                through third-party advertising platforms, including Facebook
                and Instagram Instant Forms operated through Meta Lead Ads.
              </BodyText>
            </div>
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

            <BodyText>
              Depending on how you interact with our Website, advertisements, or
              services, we may collect the following categories of information:
            </BodyText>

            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Personal Information:</strong> Full name, email address,
                phone number, and other contact details that you voluntarily
                provide to us.
              </li>

              <li>
                <strong>Business Information:</strong> Company name, company
                website, business type, professional designation, and other
                relevant business details.
              </li>

              <li>
                <strong>Contact Form Information:</strong> Details submitted
                through our &quot;Start A Project&quot;, contact, consultation,
                and business enquiry forms.
              </li>

              <li>
                <strong>Business Enquiries:</strong> Information related to your
                business requirements, existing systems, project goals,
                estimated budget, and project timeline.
              </li>

              <li>
                <strong>Advertising and Lead Form Information:</strong>{" "}
                Information voluntarily submitted through advertising campaigns
                and lead generation forms, including Meta Lead Ads, Facebook
                Instant Forms, Instagram Instant Forms, and other advertising
                platforms.
              </li>

              <li>
                <strong>Lead Qualification Information:</strong> Responses
                regarding your service requirements, estimated project budget,
                purchasing authority, project timeline, outsourcing
                requirements, monthly project volume, and preferred partnership
                model.
              </li>

              <li>
                <strong>Communication Information:</strong> Information shared
                during business communications through email, telephone,
                WhatsApp, meetings, or other communication channels.
              </li>

              <li>
                <strong>Technical Information:</strong> IP address, browser
                type, operating system, and Internet Service Provider (ISP).
              </li>

              <li>
                <strong>Device Information:</strong> Device type, screen
                resolution, and device identifiers.
              </li>

              <li>
                <strong>Cookies:</strong> Small data files stored on your device
                that may help us understand usage patterns.
              </li>

              <li>
                <strong>Analytics Data:</strong> Navigational data, page views,
                clickstream data, and advertising interaction information, where
                applicable.
              </li>
            </ul>
          </div>

          {/* Section 4: How We Use Information */}
          <div id="section-4">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              4. How We Use Information
            </HeadingText>

            <BodyText>
              We may use the information we collect for the following purposes:
            </BodyText>

            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                Respond to business enquiries, project requests, and
                consultation requests.
              </li>

              <li>
                Understand your business requirements and provide relevant
                proposals, quotations, and recommendations.
              </li>

              <li>
                Evaluate project suitability, service requirements, and
                potential business or white-label partnerships.
              </li>

              <li>
                Contact you through email, telephone, WhatsApp, or other
                appropriate communication channels regarding your submitted
                enquiry, subject to applicable consent requirements.
              </li>

              <li>
                Schedule consultations, meetings, project discussions, and
                follow-up communications.
              </li>

              <li>
                Deliver website development, software development, branding,
                digital marketing, and white-label services.
              </li>

              <li>
                Manage business relationships and prospective customer
                enquiries.
              </li>

              <li>
                Measure advertising performance and evaluate the effectiveness
                of our lead generation campaigns.
              </li>

              <li>
                Improve website functionality, design, services, and user
                experience.
              </li>

              <li>Analyze website traffic and user interactions.</li>

              <li>
                Send promotional communications where appropriate consent has
                been obtained.
              </li>

              <li>
                Prevent fraud, maintain security, and comply with applicable
                legal obligations.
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

            <div className="space-y-3">
              <BodyText>
                We may use third-party service providers for website hosting,
                analytics, advertising, business communications, customer
                relationship management, and automation.
              </BodyText>

              <BodyText>
                These services may include Google Analytics, Google Ads, Meta
                advertising platforms, email service providers, cloud storage
                platforms, and lead management tools.
              </BodyText>

              <BodyText>
                Where service providers process personal information on our
                behalf, their processing is subject to applicable contractual
                and data protection requirements. Some third-party platforms may
                also process information independently under their own privacy
                policies.
              </BodyText>
            </div>

            {/* Section 9.1: Meta Lead Ads */}
            <div id="section-9-1" className="mt-6 space-y-3">
              <HeadingText className="text-xl font-semibold mb-2 scroll-mt-(--padding-y)">
                9.1 Meta Lead Ads and Instant Forms
              </HeadingText>

              <BodyText>
                Code3 Innovative Solutions Pvt. Ltd. may use Meta advertising
                services, including Facebook and Instagram Lead Ads and Instant
                Forms, to collect enquiries from prospective clients,
                businesses, startups, agencies, and technology partners.
              </BodyText>

              <BodyText>
                When you voluntarily submit an Instant Form, we may receive the
                contact information, business details, and qualification
                responses that you provide or confirm within the form. Certain
                contact details may be pre-filled by Meta based on your account
                information.
              </BodyText>

              <BodyText>
                You should review the information displayed in the form and
                ensure that it is accurate before submitting your enquiry.
              </BodyText>

              <p className="font-semibold">
                Information collected through Instant Forms
              </p>

              <ul className="list-disc pl-6 space-y-1">
                <li>Full name, email address, and phone number.</li>

                <li>Company name and business website.</li>

                <li>
                  Website development, redesign, and e-commerce development
                  requirements.
                </li>

                <li>Estimated project budget and project timeline.</li>

                <li>Professional role and decision-making authority.</li>

                <li>White-label development and outsourcing requirements.</li>

                <li>Monthly project volume and partnership preferences.</li>

                <li>Other information voluntarily provided in the form.</li>
              </ul>

              <p className="font-semibold">
                Purpose of collecting lead information
              </p>

              <ul className="list-disc pl-6 space-y-1">
                <li>Responding to your submitted business enquiry.</li>

                <li>
                  Assessing your requirements and the suitability of our
                  services.
                </li>

                <li>
                  Providing quotations, proposals, consultations, and relevant
                  service information.
                </li>

                <li>
                  Discussing white-label development, outsourcing, and
                  technology partnership opportunities.
                </li>

                <li>
                  Following up through email, telephone, or WhatsApp, where
                  permitted by applicable law and consent requirements.
                </li>

                <li>
                  Managing prospective customer relationships and evaluating
                  advertising campaign effectiveness.
                </li>
              </ul>

              <p className="font-semibold">
                Storage and access to lead information
              </p>

              <BodyText>
                We may store submitted lead information in authorized business
                systems, spreadsheets, customer relationship management systems,
                or other lead management tools used to process and respond to
                enquiries.
              </BodyText>

              <BodyText>
                We do not sell, rent, or trade personal information collected
                through Meta Lead Ads. Access to lead information is limited to
                authorized personnel and service providers who require it for
                the purposes described in this Privacy Policy.
              </BodyText>

              <p className="font-semibold">
                Consent and communication preferences
              </p>

              <BodyText>
                Submitting an enquiry allows us to respond to the specific
                service requirements or partnership opportunities for which you
                have expressed interest, subject to applicable legal and consent
                requirements.
              </BodyText>

              <BodyText>
                Submitting an enquiry does not automatically subscribe you to
                unrelated newsletters or promotional communications. Separate
                consent will be obtained where required.
              </BodyText>

              <BodyText>
                You may request access, correction, or deletion of your
                information, withdraw consent where applicable, or request that
                we stop contacting you by using the contact details provided in
                this Privacy Policy.
              </BodyText>

              <p className="font-semibold">
                Meta&apos;s independent data processing
              </p>

              <BodyText>
                Meta may independently collect and process your information
                according to its own privacy policies and terms. We do not
                control Meta&apos;s independent data processing activities.
              </BodyText>

              <BodyText>
                For more information about how Meta processes personal
                information, please refer to the{" "}
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-highlight-text-color underline"
                >
                  Meta Privacy Policy
                </a>
                .
              </BodyText>
            </div>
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

            <div className="space-y-3">
              <BodyText>
                We retain personal information only for as long as reasonably
                necessary to fulfill the purposes described in this Privacy
                Policy, including responding to enquiries, providing services,
                managing business relationships, resolving disputes, and
                complying with applicable legal obligations.
              </BodyText>

              <BodyText>
                Information collected through advertising campaigns and Instant
                Forms may be retained while evaluating project requirements,
                communicating with prospective clients, or pursuing relevant
                business opportunities.
              </BodyText>

              <BodyText>
                Retention periods may vary depending on the nature of the
                information, the purpose for which it was collected, the status
                of the business relationship, and applicable legal requirements.
              </BodyText>

              <BodyText>
                When personal information is no longer required, we will take
                reasonable steps to securely delete or anonymize it, subject to
                applicable legal and contractual retention requirements.
              </BodyText>
            </div>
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
              Depending on applicable data protection laws and your
              jurisdiction, you may have the right to:
            </BodyText>

            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Access the personal information we hold about you.</li>

              <li>
                Request correction or updating of inaccurate personal
                information.
              </li>

              <li>
                Request deletion of your personal information, subject to
                applicable legal requirements.
              </li>

              <li>Withdraw consent where processing is based on consent.</li>

              <li>Opt out of promotional and marketing communications.</li>

              <li>
                Request that we stop contacting you regarding a previously
                submitted business enquiry.
              </li>

              <li>
                Raise a concern or grievance regarding the processing of your
                personal information.
              </li>

              <li>
                Exercise any other rights available under applicable data
                protection laws.
              </li>
            </ul>

            <div className="space-y-3 mt-3">
              <BodyText>
                To exercise your applicable rights or request the deletion of
                information submitted through our Website or advertising lead
                forms, please contact us at{" "}
                <a
                  href="mailto:contact@c3is.in"
                  className="text-highlight-text-color underline"
                >
                  contact@c3is.in
                </a>
                .
              </BodyText>

              <BodyText>
                We may request additional information where reasonably necessary
                to verify your identity before processing your request.
              </BodyText>

              <BodyText>
                We will respond to valid requests in accordance with applicable
                data protection requirements. Withdrawal of consent does not
                affect the lawfulness of processing carried out before such
                withdrawal.
              </BodyText>
            </div>
          </div>

          {/* Section 16: Marketing Communications */}
          <div id="section-16">
            <HeadingText className="text-2xl font-semibold mb-2 scroll-mt-(--padding-y)">
              16. Marketing Communications
            </HeadingText>

            <div className="space-y-3">
              <BodyText>
                When you submit a business enquiry through our Website or
                advertising lead forms, we may contact you regarding the
                services, project requirements, or partnership opportunities for
                which you have expressed interest.
              </BodyText>

              <BodyText>
                Enquiry-related communications may include project discussions,
                quotations, consultation scheduling, and relevant follow-ups
                through email, telephone, or WhatsApp, subject to applicable
                consent and communication requirements.
              </BodyText>

              <BodyText>
                Where required, we will obtain separate consent before sending
                newsletters, promotional offers, or marketing communications
                unrelated to your original enquiry.
              </BodyText>

              <BodyText>
                You may opt out of marketing communications at any time by using
                the unsubscribe option provided in our emails, requesting that
                we stop contacting you, or contacting us directly at{" "}
                <a
                  href="mailto:contact@c3is.in"
                  className="text-highlight-text-color underline"
                >
                  contact@c3is.in
                </a>
                .
              </BodyText>

              <BodyText>
                Opting out of marketing communications does not necessarily
                prevent us from sending essential service-related or legally
                required communications.
              </BodyText>
            </div>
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
