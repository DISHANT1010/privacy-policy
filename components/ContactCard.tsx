import { company, SITE_URL } from "@/lib/site";

type Props = {
  /** Subject line pre-filled in the general contact email link. */
  emailSubject?: string;
  /** Label for the general email row, e.g. "Data deletion contact". */
  emailLabel?: string;
};

export function ContactCard({ emailSubject, emailLabel = "General contact" }: Props) {
  const mailto = emailSubject ? `mailto:${company.email}?subject=${encodeURIComponent(emailSubject)}` : `mailto:${company.email}`;
  return (
    <dl className="contact-card">
      <div>
        <dt>Legal entity</dt>
        <dd>{company.legalName}</dd>
      </div>
      <div>
        <dt>LLPIN</dt>
        <dd>{company.llpin}</dd>
      </div>
      <div>
        <dt>Website</dt>
        <dd>
          <a className="inline-link" href={SITE_URL}>
            {SITE_URL.replace("https://", "")}
          </a>
        </dd>
      </div>
      <div className="span-2">
        <dt>Registered office</dt>
        <dd>
          <address style={{ fontStyle: "normal" }}>{company.registeredOffice}</address>
        </dd>
      </div>
      <div>
        <dt>{emailLabel}</dt>
        <dd>
          <a className="inline-link" href={mailto}>
            {company.email}
          </a>
        </dd>
      </div>
      <div>
        <dt>Grievance Officer</dt>
        <dd>{company.grievanceOfficerName}</dd>
      </div>
      <div>
        <dt>Grievance email</dt>
        <dd>
          <a className="inline-link" href={`mailto:${company.grievanceOfficerEmail}`}>
            {company.grievanceOfficerEmail}
          </a>
        </dd>
      </div>
    </dl>
  );
}
