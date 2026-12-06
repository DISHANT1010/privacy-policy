import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { ContactCard } from "@/components/ContactCard";
import { company, LAST_UPDATED_ISO } from "@/lib/site";

const description =
  "Terms of Service for Qunosis Solutions LLP's software, SaaS and WhatsApp Business Platform integration services, including customer responsibilities, Meta policy compliance and messaging consent.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "article",
    url: "/terms",
    title: `Terms of Service | ${company.legalName}`,
    description,
    siteName: company.legalName,
    modifiedTime: LAST_UPDATED_ISO,
  },
  twitter: { card: "summary", title: `Terms of Service | ${company.legalName}`, description },
};

const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: "acceptance",
    num: "1",
    title: "Introduction and Acceptance of Terms",
    toc: "Introduction & Acceptance",
    body: (
      <>
        <p>
          These Terms of Service (&ldquo;<strong>Terms</strong>&rdquo;) govern access to and use of the websites, software,
          SaaS applications, WhatsApp automation and integration services, and related support provided by{" "}
          {company.legalName}, a limited liability partnership registered in India under the Limited Liability
          Partnership Act, 2008 (LLPIN: {company.llpin}), with its registered office at {company.registeredOffice}{" "}
          (&ldquo;<strong>Qunosis</strong>&rdquo;, &ldquo;<strong>we</strong>&rdquo;, &ldquo;<strong>us</strong>&rdquo;).
        </p>
        <p>
          By creating an account, connecting a WhatsApp Business Account or other Meta asset to our Services, signing an
          order form or proposal that references these Terms, or otherwise using the Services, you agree to these Terms on
          behalf of the business you represent (&ldquo;<strong>Customer</strong>&rdquo; or &ldquo;<strong>you</strong>
          &rdquo;). You confirm that you are at least 18 years old and have authority to bind that business. If you do not
          agree, do not use the Services.
        </p>
        <p>
          If you have a separately signed agreement with us, that agreement prevails over these Terms to the extent of any
          conflict. Our <a href="/privacy-policy">Privacy Policy</a> and{" "}
          <a href="/data-deletion">Data Deletion Instructions</a> form part of these Terms.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    num: "2",
    title: "Definitions",
    body: (
      <ul>
        <li>
          <strong>&ldquo;Services&rdquo;</strong> means the software, SaaS products, dashboards, APIs, WhatsApp automation,
          integrations, custom development and support we provide to you.
        </li>
        <li>
          <strong>&ldquo;Meta&rdquo;</strong> means Meta Platforms, Inc., Meta Platforms Ireland Limited and their
          affiliates, including WhatsApp LLC.
        </li>
        <li>
          <strong>&ldquo;WhatsApp Business Platform&rdquo;</strong> means the WhatsApp Business Solution, including the
          WhatsApp Cloud API, operated by Meta.
        </li>
        <li>
          <strong>&ldquo;WABA&rdquo;</strong> means a WhatsApp Business Account, and <strong>&ldquo;Meta Assets&rdquo;</strong>{" "}
          means your WABAs, WhatsApp phone numbers, Meta Business portfolio, Facebook Pages, Instagram accounts and similar
          assets.
        </li>
        <li>
          <strong>&ldquo;Meta Terms&rdquo;</strong> means all terms and policies Meta applies to the WhatsApp Business
          Platform and Meta developer products, including the Meta Terms for WhatsApp Business, WhatsApp Business Solution
          Terms, WhatsApp Business Messaging Policy, WhatsApp Commerce Policy, Meta Platform Terms and Meta Developer
          Policies, each as updated from time to time.
        </li>
        <li>
          <strong>&ldquo;Customer Data&rdquo;</strong> means information you or your end customers submit to, or that we
          receive on your behalf through, the Services &ndash; including messages, contacts, templates and Meta Platform
          Data relating to your Meta Assets.
        </li>
        <li>
          <strong>&ldquo;End Users&rdquo;</strong> means the people your business communicates with using the Services.
        </li>
        <li>
          <strong>&ldquo;Authorised Users&rdquo;</strong> means your employees and contractors whom you permit to use the
          Services under your account.
        </li>
      </ul>
    ),
  },
  {
    id: "services",
    num: "3",
    title: "Description of Services",
    body: (
      <>
        <p>Depending on what you subscribe to or commission, our Services may include:</p>
        <ul>
          <li>WhatsApp Business API integration and onboarding of your WABA and phone numbers;</li>
          <li>WhatsApp and business-messaging automation, such as chatbots, auto-replies, workflows and notifications;</li>
          <li>tools for creating and managing message templates, contacts, opt-ins and conversations;</li>
          <li>custom software development, SaaS applications and cloud solutions; and</li>
          <li>implementation, maintenance and support services.</li>
        </ul>
        <p>
          The specific scope, deliverables, service levels and fees for paid Services are set out in the applicable order
          form, proposal, statement of work or online plan (each an &ldquo;<strong>Order</strong>&rdquo;).
        </p>
      </>
    ),
  },
  {
    id: "whatsapp-integration",
    num: "4",
    title: "WhatsApp Business Platform Integration",
    toc: "WhatsApp Integration",
    body: (
      <>
        <p>
          Our WhatsApp features use the WhatsApp Business Platform, which is owned and operated by Meta. To use them, you
          must have, or create, a WABA and accept the Meta Terms that apply to it. Your WABA and phone numbers remain your
          assets; Meta is your direct provider of the WhatsApp Business Platform, and Qunosis acts as your technology
          provider.
        </p>
        <ul>
          <li>
            Meta reviews and approves (or rejects) WABAs, display names, phone numbers and message templates. We cannot
            guarantee any approval, quality rating or messaging limit.
          </li>
          <li>
            
              Meta charges for WhatsApp messages according to its published pricing. Unless your Order says otherwise, these
              charges are billed by Meta directly to the payment method on your WABA and are separate from our fees.
            
          </li>
          <li>
            Meta may limit, suspend or disable a WABA, phone number or template based on quality, user feedback or policy
            violations. Such actions are outside our control.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "account-registration",
    num: "5",
    title: "Customer Account Registration",
    toc: "Account Registration",
    body: (
      <>
        <p>
          You must provide accurate, current and complete information when registering and keep it up to date. You are
          responsible for all activity under your account, for keeping login credentials confidential, for the actions of
          your Authorised Users, and for removing access for people who leave your business. Notify us immediately at {mail}{" "}
          if you suspect unauthorised use of your account.
        </p>
      </>
    ),
  },
  {
    id: "authorisation",
    num: "6",
    title: "Customer Authorisation and Permissions",
    toc: "Authorisation & Permissions",
    body: (
      <>
        <p>
          By connecting a Meta Asset to our Services you represent and warrant that you <strong>own the asset or are
          authorised by its owner to manage it</strong> and to grant Qunosis access to it.
        </p>
        <p>
          You authorise and instruct Qunosis to access, collect, store, use and transmit Customer Data &ndash; including
          Meta Platform Data obtained through the permissions you approve on Meta&rsquo;s screens &ndash; as necessary to
          provide, secure and support the Services, as described in our Privacy Policy. We process Customer Data on your
          behalf and at your direction. You may revoke this authorisation at any time by disconnecting our app in your Meta
          Business settings or by contacting us; some or all Services will then stop working.
        </p>
      </>
    ),
  },
  {
    id: "customer-responsibilities",
    num: "7",
    title: "Customer Responsibilities",
    body: (
      <>
        <p>You are responsible for:</p>
        <ul>
          <li>your business activities, products and services, and the content of every message sent from your account;</li>
          <li>
            complying with all laws that apply to your communications, including consumer protection, data protection
            (such as the Digital Personal Data Protection Act, 2023), telecommunications and sector-specific rules;
          </li>
          <li>
            providing End Users with a privacy notice that explains how you use their information, including your use of
            service providers such as Qunosis;
          </li>
          <li>maintaining accurate business profile and contact details on WhatsApp, including customer-support contact information;</li>
          <li>offering End Users a clear way to reach a human when you use automated messaging; and</li>
          <li>reviewing automations and templates you configure to ensure they work as you intend.</li>
        </ul>
      </>
    ),
  },
  {
    id: "messaging-consent",
    num: "8",
    title: "WhatsApp Messaging Consent Requirements",
    toc: "Messaging Consent",
    body: (
      <>
        <p>
          Before sending any WhatsApp message to an End User &ndash; whether marketing, utility, authentication or any other
          business communication &ndash; <strong>you must obtain the End User&rsquo;s opt-in</strong> in accordance with the
          WhatsApp Business Messaging Policy and applicable law. In particular, you must:
        </p>
        <ul>
          <li>collect opt-in only from people who have provided their mobile number to you;</li>
          <li>clearly identify your business and the kinds of messages the person is agreeing to receive;</li>
          <li>keep records of opt-ins sufficient to demonstrate consent if asked by Meta, a regulator or us;</li>
          <li>
            honour every request to stop, block or opt out promptly, whether made on WhatsApp or elsewhere, and not message
            people who have opted out; and
          </li>
          <li>send messages outside WhatsApp&rsquo;s customer-service window only using approved message templates.</li>
        </ul>
        <p>
          We do not obtain consent on your behalf and are not responsible for any messages you send without valid consent.
        </p>
      </>
    ),
  },
  {
    id: "meta-terms",
    num: "9",
    title: "Meta Platform Terms and Policies",
    toc: "Meta Terms & Policies",
    body: (
      <>
        <p>
          You must comply with the Meta Terms at all times, including the{" "}
          <a href="https://www.whatsapp.com/legal/meta-terms-whatsapp-business" target="_blank" rel="noopener noreferrer">
            Meta Terms for WhatsApp Business
          </a>
          , the{" "}
          <a href="https://www.whatsapp.com/legal/business-solution-terms" target="_blank" rel="noopener noreferrer">
            WhatsApp Business Solution Terms
          </a>
          , the{" "}
          <a href="https://business.whatsapp.com/policy" target="_blank" rel="noopener noreferrer">
            WhatsApp Business Messaging and Commerce Policies
          </a>{" "}
          and, where relevant, the{" "}
          <a href="https://developers.facebook.com/terms/" target="_blank" rel="noopener noreferrer">
            Meta Platform Terms
          </a>{" "}
          and{" "}
          <a href="https://developers.facebook.com/devpolicy/" target="_blank" rel="noopener noreferrer">
            Developer Policies
          </a>
          .
        </p>
        <p>
          Nothing in these Terms permits you to use the Services in a way the Meta Terms prohibit. If these Terms conflict
          with the Meta Terms in relation to Meta products, the stricter requirement applies. As a Meta Tech Provider, we
          are required to act on Meta&rsquo;s instructions &ndash; for example, to suspend a customer&rsquo;s access, to
          delete data, or to pass on notices &ndash; and you agree that we may do so.
        </p>
        <p>
          <strong>Independence from Meta.</strong> Qunosis is an independent technology provider. We are not owned,
          operated, sponsored or endorsed by Meta or WhatsApp. &ldquo;WhatsApp&rdquo;, &ldquo;Meta&rdquo; and related
          marks belong to their respective owners.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    num: "10",
    title: "Acceptable Use Policy",
    body: (
      <>
        <p>You must use the Services only for lawful business purposes and in a way that:</p>
        <ul>
          <li>respects the privacy and preferences of End Users;</li>
          <li>sends relevant, expected messages that End Users have opted in to receive;</li>
          <li>does not degrade, overload or interfere with the Services, Meta&rsquo;s systems or other customers; and</li>
          <li>does not expose Qunosis, Meta or End Users to legal, security or reputational harm.</li>
        </ul>
      </>
    ),
  },
  {
    id: "prohibited-activities",
    num: "11",
    title: "Prohibited Activities",
    body: (
      <>
        <p>You must not, and must not allow anyone else to:</p>
        <ul>
          <li>send spam, bulk unsolicited messages, or messages to people who have not opted in or who have opted out;</li>
          <li>engage in fraud, phishing, impersonation, or misleading or deceptive practices;</li>
          <li>harass, threaten, abuse or discriminate against any person;</li>
          <li>
            send or promote content or goods prohibited by the WhatsApp Business Messaging or Commerce Policies or by law,
            including sexually explicit content, illegal drugs, weapons, real-money gambling where not permitted, and
            other restricted products and services;
          </li>
          <li>
            request or share full payment-card numbers, bank account numbers, national identity numbers or other sensitive
            identifiers in breach of WhatsApp policy, or health information where regulations prohibit it;
          </li>
          <li>
            use the Services in breach of the restrictions the WhatsApp Business Solution Terms place on artificial
            intelligence providers and AI-powered experiences;
          </li>
          <li>sell, license or purchase Meta Platform Data, or use it for surveillance or to build profiles of individuals;</li>
          <li>upload malware, probe or test our systems for vulnerabilities without our written permission, or bypass security or usage limits;</li>
          <li>reverse engineer, copy, resell or sublicense the Services except as allowed by your Order; or</li>
          <li>use the Services to infringe anyone&rsquo;s intellectual property or other rights.</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-protection",
    num: "12",
    title: "Data Protection and Privacy",
    body: (
      <>
        <p>
          Our <a href="/privacy-policy">Privacy Policy</a> describes how we handle personal information. For Customer Data
          about your End Users, you are the data controller (Data Fiduciary) and Qunosis is your service provider (Data
          Processor). Accordingly:
        </p>
        <ul>
          <li>we process Customer Data only to provide the Services and in accordance with your documented instructions, these Terms and the law;</li>
          <li>we do not sell Customer Data or use it for advertising or our own unrelated purposes;</li>
          <li>we protect Customer Data with the safeguards described in our Privacy Policy;</li>
          <li>
            we engage service providers only under written terms that require them to protect Customer Data and use it
            only to provide services to us;
          </li>
          <li>we will notify you without undue delay after becoming aware of a security incident affecting your Customer Data;</li>
          <li>
            we will assist you, where reasonable, in responding to End Users&rsquo; requests to access, correct or delete
            their information; and
          </li>
          <li>
            on your request, or when your account ends, we will delete Customer Data as described in our{" "}
            <a href="/data-deletion">Data Deletion Instructions</a>, except where the law requires us to keep it.
          </li>
        </ul>
        <p>
          You are responsible for having a lawful basis, including any required consent, for the Customer Data you instruct
          us to process. If you require a separate data processing agreement, contact us at {mail}.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    num: "13",
    title: "Intellectual Property Rights",
    toc: "Intellectual Property",
    body: (
      <>
        <p>
          Qunosis and its licensors own all rights in the Services, including software, designs, documentation and
          know-how. Subject to these Terms and payment of applicable fees, we grant you a limited, non-exclusive,
          non-transferable licence to use the Services for your internal business purposes during your subscription.
        </p>
        <p>
          You retain all rights in Customer Data and your own content, trade marks and materials, and grant us a licence to
          use them only as needed to provide the Services. Ownership of custom deliverables developed specifically for you
          is governed by the relevant Order; if the Order is silent, we retain ownership of our pre-existing and generic
          components and grant you a perpetual licence to use them as part of the deliverable.
        </p>
        <p>
          If you send us feedback or suggestions, we may use them without obligation to you.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    num: "14",
    title: "Third-Party Services and Integrations",
    toc: "Third-Party Services",
    body: (
      <>
        <p>
          The Services depend on, and may connect to, third-party products such as the WhatsApp Business Platform and other
          Meta APIs, cloud hosting, payment gateways and other software you choose to integrate. Those products are
          governed by their providers&rsquo; own terms and privacy policies, which you are responsible for accepting and
          following.
        </p>
        <p>
          Meta may independently change, restrict, suspend, deprecate or discontinue its APIs, features, pricing, policies
          or your access to them, at any time and without notice to us. We are not responsible for third-party products or
          for any effect such changes have on the Services, but we will make reasonable efforts to adapt the Services and to
          inform you of changes that materially affect you.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    num: "15",
    title: "Service Availability and Maintenance",
    toc: "Availability & Maintenance",
    body: (
      <>
        <p>
          We work to keep the Services available and reliable, but we do not guarantee uninterrupted or error-free
          operation. The Services may be unavailable during scheduled maintenance, which we try to perform at times of low
          usage and announce in advance where practical, and during emergency maintenance or events beyond our reasonable
          control.
        </p>
        <p>
          We do not control, and do not guarantee the availability, performance or message delivery of, the WhatsApp
          Business Platform or any other third-party platform. Any specific service levels apply only if stated in your
          Order.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    num: "16",
    title: "Fees and Payments",
    body: (
      <>
        <p>
          You agree to pay the fees set out in your Order or the plan you select. Unless the Order states otherwise: fees
          are quoted in Indian Rupees and exclude Goods and Services Tax (GST) and other applicable taxes, which will be
          added to invoices; invoices are payable within the period stated on them; and fees already paid are
          non-refundable except where the law or your Order provides otherwise.
        </p>
        <p>
          WhatsApp messaging charges levied by Meta are separate from our fees (see Section 4). We may suspend the
          Services if undisputed amounts remain overdue after we have given you notice. We may change our fees for future
          billing periods by giving you at least 30 days&rsquo; notice.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    num: "17",
    title: "Suspension and Termination",
    toc: "Suspension & Termination",
    body: (
      <>
        <p>
          <strong>By you.</strong> You may stop using the Services and close your account at any time, subject to any
          minimum term or notice period in your Order.
        </p>
        <p>
          <strong>By us.</strong> We may suspend or terminate your access, in whole or in part, immediately and with notice
          where practicable, if: you materially breach these Terms or the Meta Terms; your use creates a security, legal or
          reputational risk, or harms End Users; Meta requires or instructs us to do so, or restricts our or your access to
          its platform; we are required to by law; or fees remain unpaid after notice. We may also terminate for
          convenience on 30 days&rsquo; written notice.
        </p>
        <p>
          <strong>Effect of termination.</strong> On termination, your right to use the Services ends and we will revoke
          our access to your Meta Assets. Before termination takes effect, you may request an export of your Customer Data
          where technically feasible. We will then delete Customer Data in accordance with our Privacy Policy and{" "}
          <a href="/data-deletion">Data Deletion Instructions</a>. Sections that by their nature should survive &ndash;
          including fees owed, intellectual property, limitation of liability, indemnification and governing law &ndash;
          survive termination.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    num: "18",
    title: "Limitation of Liability",
    body: (
      <>
        <p>To the maximum extent permitted by law:</p>
        <ul>
          <li>
            neither party is liable to the other for any indirect, incidental, special, consequential or punitive damages,
            or for loss of profits, revenue, business, goodwill or data, however caused;
          </li>
          <li>
            Qunosis is not liable for any loss caused by the acts or omissions of Meta, WhatsApp or other third-party
            platforms, including suspension of your WABA or phone number, template rejection, API changes or message
            delivery failures; and
          </li>
          <li>
            
              Qunosis&rsquo;s total aggregate liability arising out of or relating to these Terms or the Services is limited
              to the fees you actually paid to Qunosis for the Services in the 12 months before the event giving rise to
              the claim.
            
          </li>
        </ul>
        <p>
          Nothing in these Terms limits liability that cannot be limited under applicable law, including liability for
          fraud.
        </p>
      </>
    ),
  },
  {
    id: "indemnification",
    num: "19",
    title: "Indemnification",
    body: (
      <p>
        You will defend, indemnify and hold harmless Qunosis and its partners, employees and agents from and against any
        claims, penalties, losses, damages and reasonable costs (including legal fees) arising out of or relating to: your
        messages and content; your failure to obtain valid End User consent; your breach of these Terms, the Meta Terms or
        applicable law; or your products, services or business activities.
      </p>
    ),
  },
  {
    id: "warranties",
    num: "20",
    title: "Disclaimer of Warranties",
    body: (
      <>
        <p>
          We will provide the Services with reasonable skill and care. Except as expressly stated in these Terms or your
          Order, the Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, and to the maximum extent
          permitted by law we disclaim all other warranties, express or implied, including warranties of merchantability,
          fitness for a particular purpose and non-infringement.
        </p>
        <p>
          We do not warrant that the Services will be uninterrupted or error-free, that Meta will approve any account,
          number or template, or that the Services will achieve any particular business result.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    num: "21",
    title: "Changes to Services and Terms",
    toc: "Changes",
    body: (
      <>
        <p>
          We may modify the Services, for example to add features, improve security, or respond to changes in Meta&rsquo;s
          platform or the law. We will not materially reduce the core functionality of paid Services during a paid term
          except where required by Meta, law or security.
        </p>
        <p>
          We may update these Terms by publishing a new version on this page and changing the &ldquo;Last updated&rdquo;
          date. For material changes we will give business customers at least 15 days&rsquo; notice by email or in the
          Services, unless a change is required sooner by law or Meta. Continued use of the Services after the effective
          date means you accept the updated Terms.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    num: "22",
    title: "Governing Law and Jurisdiction",
    toc: "Governing Law",
    body: (
      <>
        <p>
          These Terms, and any dispute or claim arising out of or in connection with them or the Services, are governed by
          and construed in accordance with the laws of India. Subject to the paragraph below and to applicable law, the
          competent courts in Gujarat, India have exclusive jurisdiction over any such dispute.
        </p>
        <p>
          Before starting formal proceedings, each party will try in good faith to resolve the dispute through discussion
          between senior representatives for at least 30 days after written notice of the dispute. Either party may seek
          urgent interim relief from a court of competent jurisdiction at any time.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    num: "23",
    title: "Contact Information",
    toc: "Contact",
    body: (
      <>
        <p>
          Questions about these Terms, notices and legal correspondence should be sent to {company.legalName} using the
          details below. Complaints or grievances about the processing of personal information may be sent to our Grievance
          Officer, {company.grievanceOfficerName}, at{" "}
          <a href={`mailto:${company.grievanceOfficerEmail}`}>{company.grievanceOfficerEmail}</a>.
        </p>
        <ContactCard emailSubject="Terms of Service Enquiry" />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      eyebrow="Legal · Terms"
      plainTitle="Terms of Service"
      title={
        <>
          Terms of <em>Service</em>
        </>
      }
      lede={
        <>
          The terms that govern {company.legalName}&rsquo;s software, SaaS and WhatsApp Business Platform integration
          services &ndash; including what we provide, what we expect from customers, and how Meta&rsquo;s policies apply.
        </>
      }
      intro={
        <aside className="summary-card" aria-label="Key points">
          <h2>Key points</h2>
          <ul>
            <li>You must own, or be authorised to manage, every WhatsApp Business Account you connect.</li>
            <li>You must get opt-in before messaging anyone and follow Meta&rsquo;s WhatsApp policies.</li>
            <li>No spam, fraud, harassment or prohibited content.</li>
            <li>Qunosis is independent of Meta and WhatsApp, and Meta may change or restrict its platform at any time.</li>
          </ul>
        </aside>
      }
      sections={sections}
    />
  );
}
