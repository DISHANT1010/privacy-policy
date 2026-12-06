import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { ContactCard } from "@/components/ContactCard";
import { company, DELETION_MAILTO, LAST_UPDATED_ISO } from "@/lib/site";

const description =
  "How Qunosis Solutions LLP collects, uses, shares, protects and deletes information across its website, SaaS products and WhatsApp Business Platform integrations, including Meta Platform Data.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "article",
    url: "/privacy-policy",
    title: `Privacy Policy | ${company.legalName}`,
    description,
    siteName: company.legalName,
    modifiedTime: LAST_UPDATED_ISO,
  },
  twitter: { card: "summary", title: `Privacy Policy | ${company.legalName}`, description },
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    num: "A",
    title: "Introduction",
    body: (
      <>
        <p>
          {company.legalName} (&ldquo;<strong>Qunosis</strong>&rdquo;, &ldquo;<strong>we</strong>&rdquo;, &ldquo;
          <strong>us</strong>&rdquo; or &ldquo;<strong>our</strong>&rdquo;) is a limited liability partnership registered in
          India (LLPIN: {company.llpin}) with its registered office at {company.registeredOffice} We are a software
          development and SaaS company. We build and operate WhatsApp Business API integrations,
          WhatsApp and business-messaging automation, custom software, SaaS applications and cloud solutions for businesses.
        </p>
        <p>
          This Privacy Policy explains what information we collect or process, why, who we share it with, how we protect
          it, how long we keep it, and how you can access, correct or delete it. It applies to:
        </p>
        <ul>
          <li>
            our website, <a href={company.website}>{company.website}</a>, and its legal and contact pages;
          </li>
          <li>our SaaS products, dashboards and customer portals (together, the &ldquo;<strong>Services</strong>&rdquo;);</li>
          <li>
            our WhatsApp automation systems and our integrations with the Meta and WhatsApp Business Platform, including
            the Meta app(s) we operate as a Meta Tech Provider; and
          </li>
          <li>our sales, onboarding and customer-support communications.</li>
        </ul>

        <h3>Our two roles</h3>
        <p>
          We handle information in two different capacities, and this policy keeps them separate throughout:
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Whose information</th>
                <th scope="col">Who decides how it is used</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Qunosis as data controller</strong>
                  <br />
                  (&ldquo;Data Fiduciary&rdquo; under India&rsquo;s Digital Personal Data Protection Act, 2023)
                </td>
                <td>
                  Website visitors, prospective customers, and the people at our business customers who hold accounts with
                  us, contact us or receive our support.
                </td>
                <td>Qunosis, as described in this policy.</td>
              </tr>
              <tr>
                <td>
                  <strong>Qunosis as service provider / processor</strong>
                  <br />
                  (&ldquo;Data Processor&rdquo; under the DPDP Act; &ldquo;Tech Provider&rdquo; under the Meta Platform
                  Terms)
                </td>
                <td>
                  The end customers of our business customers &ndash; for example, people who send WhatsApp messages to, or
                  receive messages from, a business that uses our Services.
                </td>
                <td>
                  The business customer. We process this information only on its behalf, at its direction and for the
                  purposes it has authorised.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If you are an end customer of a business that uses Qunosis, that business is responsible for its own privacy
          notice and for obtaining your consent. Please contact the business first; if you contact us instead, we will
          pass your request to the relevant business and support it in responding (see{" "}
          <a href="#user-rights">Section I</a>).
        </p>
        <p>
          Qunosis is an independent technology provider. We are not owned, operated or endorsed by Meta Platforms, Inc.,
          Meta Platforms Ireland Limited or WhatsApp LLC. Meta and WhatsApp process information under their own privacy
          policies and terms.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    num: "B",
    title: "Information We Collect",
    body: (
      <>
        <p>
          We collect only what we need to provide and secure the Services. The categories below are grouped by{" "}
          <strong>how</strong> we obtain the information.
        </p>

        <h3>B.1 Information you give us directly</h3>
        <ul>
          <li>
            <strong>Business account information:</strong> business name, account administrator names, business email
            addresses, phone numbers, job titles, billing details and GST information where applicable.
          </li>
          <li>
            <strong>Configuration you create in our Services:</strong> automation workflows, chatbot flows, message
            template drafts, contact labels and settings.
          </li>
          <li>
            <strong>Customer-support communications:</strong> emails, messages and attachments you send us, and our
            replies.
          </li>
          <li>
            <strong>Enquiries:</strong> information you submit through our website contact form or by email, such as your
            name, company, email address and message.
          </li>
        </ul>

        <h3>B.2 Information collected automatically</h3>
        <ul>
          <li>
            <strong>Technical and log information:</strong> IP address, browser type, device and operating-system
            information, pages and API endpoints requested, timestamps, error reports and server logs.
          </li>
          <li>
            <strong>Cookies:</strong>{" "}
            
              our website and dashboards use cookies that are strictly necessary for them to work, such as session and
              security (CSRF-protection) cookies. We do not use advertising cookies.
            
          </li>
          <li>
            <strong>Authentication data:</strong> login identifiers and session tokens for your Qunosis account.
            Passwords, where used, are stored only in salted, hashed form and are never visible to our staff.
          </li>
        </ul>

        <h3>B.3 Information accessed through Meta APIs with your authorisation</h3>
        <p>
          When a business customer connects its Meta assets to our Services &ndash;{" "}
          using Meta&rsquo;s Embedded Signup (Facebook Login for Business) flow &ndash; Meta asks
          the customer&rsquo;s administrator to approve specific permissions. Depending on the permissions approved and
          the features the customer uses, we may receive:
        </p>
        <ul>
          <li>
            <strong>Meta Business identifiers:</strong> the Meta Business portfolio (Business Manager) ID and name.
          </li>
          <li>
            <strong>WhatsApp Business Account (WABA) identifiers:</strong> WABA ID, name, status, currency, time zone and
            messaging limits.
          </li>
          <li>
            <strong>WhatsApp phone number identifiers:</strong> phone number ID, display phone number, verified business
            name, quality rating and registration status.
          </li>
          <li>
            <strong>Access tokens:</strong> the business integration or system-user access token that lets our app call
            the WhatsApp Business Platform on the customer&rsquo;s behalf.
          </li>
          <li>
            <strong>Message templates:</strong> template names, content, language, category and approval status.
          </li>
          <li>
            <strong>Facebook Page and Instagram account information, where applicable:</strong>{" "}
            
              only if a customer connects a Facebook Page or Instagram professional account for a feature that requires
              it &ndash; the Page or account ID, name, and the messages and comments needed for that feature.
            
          </li>
          <li>
            <strong>Identity of the connecting user:</strong> the app-scoped Meta user ID and name of the person who
            completed the connection, where Meta provides them.
          </li>
        </ul>
        <p>
          
            The Meta permissions our app requests are <code>whatsapp_business_management</code>,{" "}
            <code>whatsapp_business_messaging</code> and <code>business_management</code>
          
          . We never ask for, see or store your Facebook password; authentication happens directly on Meta&rsquo;s
          systems.
        </p>

        <h3>B.4 Information we process on behalf of business customers</h3>
        <p>
          To deliver the messaging features a business customer has configured, we process information about that
          customer&rsquo;s own contacts (end customers), acting only as its service provider:
        </p>
        <ul>
          <li>
            <strong>WhatsApp messages:</strong> the content of messages sent and received through the customer&rsquo;s
            WhatsApp Business number, including text and media, where required to provide the Service.
          </li>
          <li>
            <strong>Message metadata:</strong> sender and recipient WhatsApp phone numbers, WhatsApp profile name (as
            provided by the WhatsApp Business Platform), message IDs, timestamps, and delivery and read statuses sent to us
            by webhook.
          </li>
          <li>
            <strong>Contact and opt-in records</strong> that the business customer uploads or creates, such as names,
            phone numbers, tags and opt-in or opt-out status.
          </li>
        </ul>
        <p>
          
            Message content and metadata are stored in our systems so the customer can view conversation history and run
            automations; the period is controlled as described in Section H.
          
        </p>
        <div className="note">
          <p>
            We ask business customers not to send or request full payment-card numbers, bank account numbers, government
            identity numbers or similar sensitive identifiers through WhatsApp, in line with the WhatsApp Business
            Messaging Policy.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    num: "C",
    title: "How We Use Information",
    body: (
      <>
        <p>We use information only for purposes connected with providing and protecting the Services:</p>
        <ul>
          <li>providing WhatsApp automation and integration services that a business customer has requested;</li>
          <li>connecting and maintaining the customer&rsquo;s WhatsApp Business Account, phone numbers and other Meta assets;</li>
          <li>managing messaging workflows the customer has authorised;</li>
          <li>sending and receiving messages on behalf of, and as instructed by, the authorised business;</li>
          <li>creating, submitting and managing message templates and automation configurations;</li>
          <li>providing onboarding, customer support and service announcements;</li>
          <li>troubleshooting, debugging and improving the reliability of the Services;</li>
          <li>maintaining platform security, monitoring for abuse, and preventing fraud and unauthorised access;</li>
          <li>billing, accounting and record-keeping for our business customers;</li>
          <li>complying with legal obligations, lawful requests and the terms of the platforms we integrate with; and</li>
          <li>establishing, exercising or defending legal claims.</li>
        </ul>
        <p>
          Information we process on behalf of a business customer (Section B.3 and B.4) is used only to provide the
          Services to that customer and in line with its instructions. We do not use it for our own marketing, and we do
          not use it to make decisions about individuals&rsquo; eligibility for housing, employment, insurance, education,
          credit or government benefits.
        </p>
        <p>
          
            Where a customer enables AI-assisted features (for example, automated reply suggestions), message content may
            be sent to an AI model provider acting as our service provider, only to generate output for that customer. We
            do not permit such providers to use the data to train their models.
          
        </p>
      </>
    ),
  },
  {
    id: "meta-platform-data",
    num: "D",
    title: "Meta Platform Data",
    body: (
      <>
        <p>
          &ldquo;<strong>Meta Platform Data</strong>&rdquo; means any information we receive from Meta or through our
          Meta app, including WhatsApp Business Platform data, access tokens, Meta user and asset identifiers, and any
          derived, aggregated or anonymised form of that information.
        </p>
        <h3>How we access it</h3>
        <p>
          We access Meta Platform Data only through Meta&rsquo;s official APIs (such as the Graph API and the WhatsApp
          Cloud API) and webhooks, and only after a business customer has authorised our app to access the relevant Meta
          assets through Meta&rsquo;s own permission screens. Our access is limited to the permissions the customer
          approved and that Meta has granted to our app. A customer can withdraw that authorisation at any time (see{" "}
          <a href="/data-deletion#disconnecting-meta">Disconnecting Meta accounts</a>).
        </p>
        <h3>How we use it</h3>
        <ul>
          <li>
            We process Meta Platform Data <strong>only on behalf of, and at the direction of, the business customer</strong>{" "}
            that authorised it, and only to provide the Services that customer requested.
          </li>
          <li>
            We keep each customer&rsquo;s Meta Platform Data logically separated from other customers&rsquo; data.
          </li>
          <li>
            We <strong>do not sell, license or purchase</strong> Meta Platform Data.
          </li>
          <li>
            We <strong>do not use</strong> Meta Platform Data for advertising, for building or augmenting user profiles,
            for surveillance, or for any purpose of our own that is unrelated to the customer&rsquo;s use of the Services.
          </li>
          <li>
            We <strong>do not share</strong> Meta Platform Data with unrelated third parties. We share it only as described
            in <a href="#data-sharing">Section F</a>: with the authorised customer, with service providers who help us run
            our app under written obligations, with Meta, or where the law requires.
          </li>
          <li>We do not attempt to re-identify de-identified or anonymised Meta Platform Data.</li>
        </ul>
        <h3>Access tokens and credentials</h3>
        <p>
          Access tokens and app secrets are treated as confidential credentials.{" "}
          
            They are stored encrypted on our servers, are never exposed in web pages or client-side code, and are
            accessible only to the systems and authorised personnel that need them to operate the integration.
          {" "}
          We never ask customers or their staff to send us Meta passwords or access tokens by email or chat.
        </p>
        <h3>Deletion of Meta Platform Data</h3>
        <p>
          We delete Meta Platform Data when it is no longer needed for the Services, when the business customer or a
          person entitled to do so asks us to (see our <a href="/data-deletion">Data Deletion</a> page), when the customer
          closes its account, when Meta requests it, or when the law requires it &ndash; unless we are legally required to
          keep it, in which case we keep only what is required, for as long as required.
        </p>
      </>
    ),
  },
  {
    id: "whatsapp-communications",
    num: "E",
    title: "WhatsApp Communications",
    body: (
      <>
        <p>
          When a business customer uses our Services, messages between that business and its customers travel through the
          WhatsApp Business Platform operated by Meta. To provide the automation the customer has configured, our systems
          may receive incoming messages and delivery statuses by webhook, apply the customer&rsquo;s rules and workflows,
          generate or select a reply, send outgoing messages through the WhatsApp Business Platform API, and display the
          conversation to the business&rsquo;s authorised staff.
        </p>
        <p>
          Messages sent through the WhatsApp Business Platform may be processed by Meta and by the business and its
          service providers (such as Qunosis), and are subject to WhatsApp&rsquo;s own terms and privacy policy.
        </p>
        <h3>Responsibilities of businesses using our Services</h3>
        <ul>
          <li>
            Each business is responsible for obtaining valid opt-in from the people it messages before contacting them on
            WhatsApp, and for giving any notices required by law.
          </li>
          <li>
            Each business must honour requests to stop, block or opt out promptly, and must comply with the WhatsApp
            Business Messaging Policy, the WhatsApp Commerce Policy and applicable law.
          </li>
          <li>
            Where a business uses automated replies, it must provide a clear path to reach a human (for example, by
            transfer to an agent, email or phone).
          </li>
        </ul>
        <p>
          If you receive a WhatsApp message from a business that uses our Services and you no longer want to receive
          messages, reply with the opt-out instruction the business provides, block the business in WhatsApp, or contact
          the business directly. You may also tell us at <a href={`mailto:${company.email}`}>{company.email}</a> and we
          will pass your request to the business.
        </p>
      </>
    ),
  },
  {
    id: "data-sharing",
    num: "F",
    title: "Data Sharing",
    body: (
      <>
        <p>We do not sell personal information. We share information only in these circumstances:</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Recipient</th>
                <th scope="col">What and why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>The authorised business customer</strong>
                </td>
                <td>
                  Conversation data, contact records, delivery statuses, analytics and account data relating to that
                  customer&rsquo;s own account, so it can run its business messaging.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Infrastructure and cloud hosting providers</strong>
                </td>
                <td>
                  Providers that host our servers, databases and backups.{" "}
                  
                    They store and process data on our behalf in the regions we select, and do not use it for their own
                    purposes.
                  
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Technical service providers</strong>
                </td>
                <td>
                  Providers of services such as email delivery, error monitoring, customer support tooling,{" "}
                  payment processing and, where enabled by the customer, AI features (Section C).
                  Each receives only the information needed for its task.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Meta Platforms and WhatsApp</strong>
                </td>
                <td>
                  Information sent to the WhatsApp Business Platform and other Meta APIs to deliver messages, manage
                  templates and accounts, and as required by Meta&rsquo;s terms (for example, responding to Meta
                  compliance or data-deletion requests).
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Government and law-enforcement authorities</strong>
                </td>
                <td>
                  Where we are required to by applicable law, a court order or a lawful request, or where necessary to
                  protect the rights, property or safety of our customers, the public or Qunosis. Where permitted, we will
                  notify the affected customer before disclosure.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Professional advisers and successors</strong>
                </td>
                <td>
                  Our lawyers, auditors and accountants under confidentiality obligations; and a buyer or successor in a
                  merger, acquisition or reorganisation, who must continue to protect the information in line with this
                  policy.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Our service providers</h3>
        <p>
          
            Before a service provider can access information we hold &ndash; and in particular Meta Platform Data &ndash; it
            must agree in writing to process it only on our behalf and for the services we have asked it to perform, to
            protect it with appropriate security, and to delete it when it no longer provides those services.
          {" "}
          We remain responsible for their handling of that information. Business customers can request a current list of
          our sub-processors by emailing <a href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "data-storage-security",
    num: "G",
    title: "Data Storage and Security",
    toc: "Storage & Security",
    body: (
      <>
        <p>
          We use administrative, technical and organisational safeguards designed to protect information against
          unauthorised access, loss, misuse or alteration, appropriate to the sensitivity of the information. These
          include:
        </p>
        <ul>
          <li>
            <strong>Encryption in transit:</strong>{" "}
            
              our website, dashboards, APIs and webhook endpoints use HTTPS (TLS), and our connections to Meta&rsquo;s APIs
              are encrypted.
            
          </li>
          <li>
            <strong>Secure credential management:</strong> access tokens, API keys and app secrets are stored encrypted and kept out of source code and client-side code.
          </li>
          <li>
            <strong>Access restrictions:</strong>{" "}
            
              staff access to production systems and customer data is limited to people who need it for their role, and
              is protected by individual accounts and multi-factor authentication.
            
          </li>
          <li>
            <strong>Authentication and authorisation:</strong>{" "}
            customer accounts require authentication, and each customer can access only its own workspace and data.
          </li>
          <li>
            <strong>Infrastructure monitoring:</strong>{" "}
            we log and monitor our systems for errors, unusual activity and security events.
          </li>
          <li>
            <strong>Security incident handling:</strong>{" "}
            
              we maintain a process to investigate and contain security incidents and to notify affected customers, Meta
              and the relevant authorities (including CERT-In and, when applicable, the Data Protection Board of India)
              within the timelines required by law and platform terms.
            
          </li>
        </ul>
        <p>
          No method of transmission or storage is completely secure, and we cannot guarantee absolute security. If you
          believe you have found a security vulnerability in our Services, please email{" "}
          <a href={`mailto:${company.email}?subject=Security%20Vulnerability%20Report`}>{company.email}</a> with the subject
          &ldquo;Security Vulnerability Report&rdquo;. We review every report and fix confirmed issues promptly.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    num: "H",
    title: "Data Retention",
    body: (
      <>
        <p>
          We keep information only for as long as it is needed for the purposes described in this policy &ndash; to
          provide the Services, to meet legal, tax and accounting obligations, to resolve disputes, and to maintain
          security &ndash; and then delete or anonymise it.
        </p>
        <ul>
          <li>
            <strong>Business account information</strong> is kept while the account is active and afterwards for as long
            as needed for legal, tax and accounting purposes.
          </li>
          <li>
            <strong>Messages, contacts and Meta Platform Data processed for a customer</strong> are kept for the duration
            of the customer&rsquo;s use of the Services, according to the customer&rsquo;s instructions.{" "}
            
              After a customer closes its account or disconnects its Meta assets and asks us to delete its data, we delete
              or anonymise this information unless the law requires us to keep it.
            
          </li>
          <li>
            <strong>Access tokens</strong>{" "}
            are deleted or invalidated when a customer disconnects the integration or closes its account.
          </li>
          <li>
            <strong>Server and security logs</strong>{" "}
            are kept for a limited period for security and troubleshooting and then deleted.
          </li>
          <li>
            <strong>Invoices and tax records</strong> are kept for the periods required by Indian tax, accounting and LLP
            laws.
          </li>
        </ul>
        <p>
          Deleted data may remain in encrypted backups for a limited period until those backups are overwritten in the
          normal course; during that time it is not used for any purpose. Where we keep information to meet a legal
          requirement, we use it only for that purpose.
        </p>
      </>
    ),
  },
  {
    id: "user-rights",
    num: "I",
    title: "Your Rights",
    body: (
      <>
        <p>
          Subject to applicable law (including India&rsquo;s Digital Personal Data Protection Act, 2023 and its Rules as
          they come into force, and, where they apply to you, laws such as the EU or UK GDPR), you may ask us to:
        </p>
        <ul>
          <li>
            <strong>Access</strong> a summary of the personal information we hold about you and how we process it;
          </li>
          <li>
            <strong>Correct</strong> inaccurate or incomplete information, or update it;
          </li>
          <li>
            <strong>Delete</strong> personal information that is no longer needed or that you no longer wish us to
            process;
          </li>
          <li>
            <strong>Withdraw consent</strong> where processing is based on your consent (withdrawal does not affect
            processing that took place before it);
          </li>
          <li>
            <strong>Clarify</strong> how and why your information is processed, and who it is shared with; and
          </li>
          <li>
            <strong>Nominate</strong> another person to exercise your rights in the event of your death or incapacity,
            where the law provides for it.
          </li>
        </ul>
        <h3>How to make a request</h3>
        <p>
          Email <a href={`mailto:${company.email}`}>{company.email}</a> describing your request. For deletion, follow the
          steps on our <a href="/data-deletion">Data Deletion</a> page or use{" "}
          <a href={DELETION_MAILTO}>this pre-filled email link</a>. We may need to verify your identity, or your authority
          to act for a business, before acting on a request. We aim to respond within 30 days of verifying a request.
        </p>
        <h3>If you are an end customer of one of our business customers</h3>
        <p>
          For information we process on behalf of a business (Section B.4), that business decides how the information is
          used. Please contact the business directly. If you contact us, we will forward your request to the business
          promptly and help it respond, and we will act on its instructions and our legal obligations.
        </p>
        <p>
          If you are not satisfied with our response, you can contact our Grievance Officer (see <a href="#grievance-redressal">Section M</a>). You may also have
          the right to complain to a data protection authority, such as the Data Protection Board of India once it accepts
          complaints, or your local supervisory authority.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    num: "J",
    title: "Children's Privacy",
    body: (
      <>
        <p>
          Our Services are designed for businesses and are intended for use by adults acting on behalf of a business. They
          are not directed at children, and we do not knowingly collect personal information from anyone under 18 years of
          age for our own purposes.
        </p>
        <p>
          If you believe a child has provided us with personal information, please contact us at{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a> and we will delete it. Business customers are responsible
          for complying with the laws that apply to any messaging they direct to minors, including obtaining verifiable
          parental consent where required.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    num: "K",
    title: "International Data Transfers",
    body: (
      <>
        <p>
          We are based in India. Our service infrastructure and some of our service providers may store or process information in other countries.{" "}
          Meta and WhatsApp also process information in data centres around the world under their own terms.
        </p>
        <p>
          When information is transferred across borders, we take steps to ensure it remains protected, including
          contractual safeguards with our providers, and we comply with applicable restrictions &ndash; for example, any
          restrictions notified by the Government of India under the DPDP Act, and, where EU or UK data is involved, the
          transfer mechanisms required by those laws.
        </p>
      </>
    ),
  },
  {
    id: "policy-updates",
    num: "L",
    title: "Changes to This Policy",
    toc: "Policy Updates",
    body: (
      <>
        <p>
          We may update this Privacy Policy to reflect changes in our Services, our practices, the law or the terms of the
          platforms we integrate with. We will publish the updated version on this page and change the &ldquo;Last
          updated&rdquo; date at the top. If a change materially affects how we handle personal information, we will also
          notify business customers by email or through the Services before it takes effect.
        </p>
      </>
    ),
  },
  {
    id: "grievance-redressal",
    num: "M",
    title: "Grievance Redressal",
    body: (
      <>
        <p>
          For any privacy-related concerns, complaints, questions, or grievances regarding the processing of personal
          information, users may contact our designated Grievance Officer.
        </p>
        <dl className="contact-card">
          <div>
            <dt>Name</dt>
            <dd>{company.grievanceOfficerName}</dd>
          </div>
          <div>
            <dt>Designation</dt>
            <dd>Grievance Officer</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a className="inline-link" href={`mailto:${company.grievanceOfficerEmail}?subject=${encodeURIComponent("Privacy Grievance")}`}>
                {company.grievanceOfficerEmail}
              </a>
            </dd>
          </div>
          <div className="span-2">
            <dt>Registered Office</dt>
            <dd>
              <address style={{ fontStyle: "normal" }}>{company.registeredOffice}</address>
            </dd>
          </div>
        </dl>
        <p style={{ marginTop: 20 }}>
          The Grievance Officer will address grievances expeditiously and within one month of receipt, in line with the
          Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information)
          Rules, 2011.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    num: "N",
    title: "Contact Information",
    toc: "Contact",
    body: (
      <>
        <p>
          For general questions about this Privacy Policy or to exercise your rights, contact {company.legalName}:
        </p>
        <ContactCard emailSubject="Privacy Enquiry" />
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      eyebrow="Legal · Privacy"
      plainTitle="Privacy Policy"
      title={
        <>
          Privacy <em>Policy</em>
        </>
      }
      lede={
        <>
          How {company.legalName} collects, uses, shares, protects and deletes information across our website, SaaS
          products and WhatsApp Business Platform integrations &ndash; including data we access through Meta with our
          customers&rsquo; authorisation.
        </>
      }
      intro={
        <aside className="summary-card" aria-label="Summary">
          <h2>At a glance</h2>
          <ul>
            <li>We access Meta and WhatsApp data only with a business customer&rsquo;s authorisation, and only to provide the Services it requested.</li>
            <li>We do not sell personal information or Meta Platform Data, and do not use it for advertising.</li>
            <li>Businesses using our Services are responsible for getting opt-in from the people they message.</li>
            <li>
              You can ask us to access, correct or delete your information &ndash; see{" "}
              <a className="inline-link" href="/data-deletion">
                how to request deletion
              </a>
              .
            </li>
          </ul>
        </aside>
      }
      sections={sections}
    />
  );
}
