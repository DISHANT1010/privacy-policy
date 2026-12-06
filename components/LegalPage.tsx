import { LAST_UPDATED, LAST_UPDATED_ISO, company, legalPages, SITE_URL } from "@/lib/site";
import { TocNav } from "./TocNav";

export type LegalSection = {
  id: string;
  /** Short label for the table of contents; defaults to title. */
  toc?: string;
  title: string;
  /** Prefix shown before the title, e.g. "A" or "4". */
  num: string;
  body: React.ReactNode;
};

type Props = {
  path: "/privacy-policy" | "/terms" | "/data-deletion";
  eyebrow: string;
  title: React.ReactNode;
  plainTitle: string;
  lede: React.ReactNode;
  effectiveNote?: React.ReactNode;
  /** Content shown above the numbered sections (summary box, CTA, etc.). */
  intro?: React.ReactNode;
  sections: LegalSection[];
};

export function LegalPage({ path, eyebrow, title, plainTitle, lede, effectiveNote, intro, sections }: Props) {
  const tocItems = sections.map((s) => ({ id: s.id, num: s.num, label: s.toc ?? s.title }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${plainTitle} – ${company.legalName}`,
    url: `${SITE_URL}${path}`,
    dateModified: LAST_UPDATED_ISO,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: company.legalName,
      url: SITE_URL,
      email: company.email,
      identifier: { "@type": "PropertyValue", propertyID: "LLPIN", value: company.llpin },
      address: {
        "@type": "PostalAddress",
        streetAddress: "PL-18, Rameshvar Villa V-1, Near Ananta Homes, Kholwad, Kamrej",
        addressLocality: company.city,
        addressRegion: company.state,
        postalCode: company.postalCode,
        addressCountry: "IN",
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />


      <header className="legal-hero">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        <div className="meta">
          <span>
            <strong>Last updated:</strong> <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>
          </span>
          <span>
            <strong>Applies to:</strong> {company.legalName}
          </span>
          {effectiveNote}
        </div>
      </header>

      <div className="legal-shell">
        <aside className="toc-desktop" aria-label="Table of contents">
          <p className="toc-title">On this page</p>
          <TocNav items={tocItems} />
        </aside>

        <div className="legal-content">
          <details className="toc-mobile">
            <summary>
              Contents
              <svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <ol className="toc-list">
              {tocItems.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>
                    <span className="toc-num">{t.num}</span>
                    <span>{t.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <article style={{ marginTop: 24 }}>
            {intro}
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="legal-section" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  <span className="sec-num">{s.num}</span>
                  <span>{s.title}</span>
                  <a className="anchor" href={`#${s.id}`} aria-label={`Link to section: ${s.title}`}>
                    #
                  </a>
                </h2>
                {s.body}
              </section>
            ))}
          </article>

          <nav className="related" aria-label="Legal documents">
            {legalPages
              .filter((p) => p.href !== path)
              .map((p) => (
                <a key={p.href} href={p.href}>
                  <span>Also read</span>
                  <strong>{p.label}</strong>
                </a>
              ))}
          </nav>
        </div>
      </div>
    </>
  );
}
