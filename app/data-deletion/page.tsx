import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { ContactCard } from "@/components/ContactCard";
import { company, DELETION_MAILTO, LAST_UPDATED_ISO } from "@/lib/site";

const description =
  "How to request deletion of your personal information and Meta / WhatsApp-related data held by Qunosis Solutions LLP: email mail@qunosis.com with the subject “Data Deletion Request”. Processed within 30 days of verification.";

export const metadata: Metadata = {
  title: "User Data Deletion Instructions",
  description,
  alternates: { canonical: "/data-deletion" },
  openGraph: {
    type: "article",
    url: "/data-deletion",
    title: `User Data Deletion Instructions | ${company.legalName}`,
    description,
    siteName: company.legalName,
    modifiedTime: LAST_UPDATED_ISO,
  },
  twitter: { card: "summary", title: `User Data Deletion Instructions | ${company.legalName}`, description },
};

const emailTemplate = `To: ${company.email}
Subject: Data Deletion Request

Hello Qunosis team,

I request deletion of my personal information / my business's connected account data.

Name:
Registered email address with Qunosis:
Business name (if applicable):
WhatsApp Business Account name/ID or phone number (if applicable):
Other connected service (e.g. Facebook Page, Instagram account), if any:
What I want deleted: [all my data / specific data – please describe]
I am: [the account holder / an authorised representative of the business / an end customer who messaged a business]

Thank you.`;

const sections: LegalSection[] = [
  {
    id: "introduction",
    num: "A",
    title: "Introduction",
    body: (
      <>
        <p>
          {company.legalName} (&ldquo;Qunosis&rdquo;) respects your privacy. This page explains how you can ask us to delete
          personal information and associated Meta-related data (including WhatsApp Business Platform data) that we hold or
          process through our website, SaaS products and Meta integrations.
        </p>
        <p>
          It applies to business customers, the people who use our Services on their behalf, website visitors, and anyone
          whose information we hold. It works alongside our <a href="/privacy-policy">Privacy Policy</a>, which describes
          the information we process.
        </p>
      </>
    ),
  },
  {
    id: "how-to-request",
    num: "B",
    title: "How to Request Data Deletion",
    toc: "How to Request Deletion",
    body: (
      <>
        <ol className="steps">
          <li>
            <strong>Send an email</strong> to <a href={DELETION_MAILTO}>{company.email}</a>.
          </li>
          <li>
            <strong>Use the subject</strong> &ldquo;<strong>Data Deletion Request</strong>&rdquo;.
          </li>
          <li>
            <strong>Include your registered email address</strong> or other business account information so we can find
            your records.
          </li>
          <li>
            <strong>Identify the WhatsApp Business Account or connected service</strong>, if applicable &ndash; for example,
            the business name, the WhatsApp Business phone number or WABA name/ID, or the Facebook Page or Instagram account.
          </li>
          <li>
            <strong>Clearly state</strong> that you want your personal information or connected account data deleted, and
            whether you want all of it or only specific data deleted.
          </li>
        </ol>
        <div className="note">
          <p>
            <strong>Never send passwords, access tokens, one-time codes or other login credentials.</strong> We will never
            ask for them, and you do not need them to make a deletion request.
          </p>
        </div>
        <h3>Example email you can copy</h3>
        <pre className="email-template" aria-label="Example deletion request email">
          {emailTemplate}
        </pre>
        <p>
          If you cannot send email, you can also reach us through the contact page on{" "}
          <a href={`${company.website}/contact`}>{company.website.replace("https://", "")}/contact</a>; please mention
          &ldquo;Data Deletion Request&rdquo; in your message.
        </p>
        <h3>If you messaged a business that uses Qunosis</h3>
        <p>
          If you are an end customer who exchanged WhatsApp messages with one of our business customers, that business
          controls those messages. We recommend contacting the business directly. You can also send your request to us as
          described above &ndash; include the business&rsquo;s name and the phone number you used &ndash; and we will
          forward it to the business promptly and carry out deletion in our systems as the business instructs and as the
          law requires.
        </p>
      </>
    ),
  },
  {
    id: "verification",
    num: "C",
    title: "Verification Process",
    body: (
      <>
        <p>
          To protect you and our customers from fraudulent requests, we may verify your identity or your authority before
          deleting anything. For example, we may:
        </p>
        <ul>
          <li>reply to the email address registered on the account and ask you to confirm the request;</li>
          <li>ask for details only the account holder would know, such as recent invoice numbers or account settings; or</li>
          <li>
            for a business account, confirm that you are an administrator of the business or of the connected WhatsApp
            Business Account.
          </li>
        </ul>
        <p>
          We ask only for what is necessary to verify the request and use that information only for that purpose. If we
          cannot verify a request, we will tell you why and what else is needed.
        </p>
      </>
    ),
  },
  {
    id: "deletion-process",
    num: "D",
    title: "Deletion Process",
    body: (
      <>
        <p>After we have verified your request:</p>
        <ol>
          <li>
            We acknowledge your request by email and give you a reference number.
          </li>
          <li>We identify the account information and records associated with you or your business across our systems.</li>
          <li>
            We delete, or irreversibly anonymise, the applicable personal information &ndash; for example, account and
            contact details, conversation history, contact lists, automation data and stored message templates.
          </li>
          <li>
            We delete associated Meta-related data, including stored WhatsApp Business Account and phone number identifiers,
            Meta user and asset identifiers, and access tokens, and we stop accessing your Meta Assets, in accordance with
            the Meta Platform Terms and other applicable Meta requirements.
          </li>
          <li>
            We instruct the relevant service providers that process the data for us to delete it where required.
          </li>
          <li>We send you a confirmation once processing is complete, explaining any information we were required to keep and why.</li>
        </ol>
        <p>
          Deleting your data may end your ability to use some or all of our Services. Data held by Meta or WhatsApp in your
          own Meta accounts is controlled by Meta and is not deleted by this process &ndash; see{" "}
          <a href="#disconnecting-meta">Section G</a>.
        </p>
      </>
    ),
  },
  {
    id: "timeline",
    num: "E",
    title: "Processing Timeline",
    body: (
      <>
        <p>
          We aim to complete deletion <strong>within 30 days after successfully verifying your request</strong>. If we need
          clarification from you, or if a request is unusually complex, the timeline may be extended; we will tell you if
          that happens and why.
        </p>
        <p>
          Residual copies in encrypted backups are removed as those backups are overwritten in the normal course and are
          not used or restored for any other purpose in the meantime. Information we are required to keep by law is kept
          only for the legally required period (see Section F).
        </p>
      </>
    ),
  },
  {
    id: "retained-data",
    num: "F",
    title: "Data That May Be Retained",
    toc: "Data We May Retain",
    body: (
      <>
        <p>We may keep limited information after a deletion request only where necessary for:</p>
        <ul>
          <li>
            <strong>Legal compliance</strong> &ndash; where a law, court order or regulator requires us to keep it;
          </li>
          <li>
            <strong>Tax and accounting records</strong> &ndash; such as invoices and payment records, for the periods
            required by Indian tax, accounting and LLP laws;
          </li>
          <li>
            <strong>Fraud prevention</strong> &ndash; such as a minimal record that an account was closed for abuse;
          </li>
          <li>
            <strong>Security investigations</strong> &ndash; such as logs relevant to an ongoing security incident; and
          </li>
          <li>
            <strong>Dispute resolution</strong> &ndash; information needed to establish, exercise or defend legal claims.
          </li>
        </ul>
        <p>
          Retained information is kept securely, restricted to people who need it, used <strong>only</strong> for the
          purpose for which it was retained &ndash; never for unrelated purposes &ndash; and deleted when that purpose ends.
          We also keep a record of the deletion request itself, to show that we handled it.
        </p>
      </>
    ),
  },
  {
    id: "disconnecting-meta",
    num: "G",
    title: "Disconnecting Meta Accounts",
    toc: "Disconnecting Meta Accounts",
    body: (
      <>
        <p>
          You can remove Qunosis&rsquo;s access to your connected Meta assets at any time through Meta&rsquo;s own settings,
          without contacting us:
        </p>
        <ul>
          <li>
            <strong>Business customers:</strong> in Meta Business Suite / Business Settings, open the relevant WhatsApp
            Business Account (or other asset) and remove Qunosis&rsquo;s app or partner access from its connected apps or
            partners settings.
          </li>
          <li>
            <strong>Individuals who connected with a Facebook account:</strong> in Facebook, go to{" "}
            <em>Settings &amp; privacy &rarr; Settings</em> and remove our app under the apps, websites or business
            integrations section.
          </li>
        </ul>
        <p>Meta may rename or move these menus; Meta&rsquo;s Help Centre has current instructions.</p>
        <div className="note">
          <p>
            <strong>Important:</strong> revoking access stops us from accessing your Meta assets in future, but{" "}
            <strong>does not automatically delete data Qunosis has already stored</strong>. If you also want that
            information deleted, please submit a separate deletion request as described in{" "}
            <a href="#how-to-request">Section B</a>.
          </p>
        </div>
        <p>
          If Meta notifies us that a user has asked for their data to be deleted, we will act on that notice in line with
          Meta&rsquo;s requirements and this page.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    num: "H",
    title: "Contact",
    body: (
      <>
        <p>
          Send data deletion requests to <a href={DELETION_MAILTO}>{company.email}</a>. If you are unhappy with how a
          request was handled, or have any other privacy grievance, contact our Grievance Officer,{" "}
          {company.grievanceOfficerName}, at <a href={`mailto:${company.grievanceOfficerEmail}`}>{company.grievanceOfficerEmail}</a>.
        </p>
        <ContactCard emailSubject="Data Deletion Request" emailLabel="Data deletion contact" />
        <p style={{ marginTop: 24 }}>
          <a className="btn btn-primary" href={DELETION_MAILTO} style={{ color: "#fff", textDecoration: "none" }}>
            Email a Data Deletion Request
          </a>
        </p>
      </>
    ),
  },
];

export default function DataDeletionPage() {
  return (
    <LegalPage
      path="/data-deletion"
      eyebrow="Legal · Data Deletion"
      plainTitle="User Data Deletion Instructions"
      title={
        <>
          User Data <em>Deletion</em>
        </>
      }
      lede={
        <>
          How to ask {company.legalName} to delete your personal information and any Meta / WhatsApp-related data we hold
          about you or your business.
        </>
      }
      intro={
        <section className="deletion-cta" aria-labelledby="request-deletion-h">
          <h2 id="request-deletion-h">Request deletion of your data</h2>
          <p>
            Email <strong>{company.email}</strong> with the subject <strong>&ldquo;Data Deletion Request&rdquo;</strong>.
            Tell us your registered email or business account and any connected WhatsApp Business Account. We aim to
            complete deletion within 30 days of verifying your request.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href={DELETION_MAILTO}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              Send Deletion Request
            </a>
            <a className="cta-email" href={DELETION_MAILTO}>
              {company.email}
            </a>
          </div>
        </section>
      }
      sections={sections}
    />
  );
}
