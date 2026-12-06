import { company, legalPages, socials } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <div>
          <a className="site-footer__brand" href="/privacy-policy">
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent-primary)", display: "inline-block" }} />
            {company.legalName}
          </a>
          <p className="site-footer__address">
            LLPIN {company.llpin} · {company.registeredOffice}
          </p>
        </div>
        <div className="site-footer__meta">
          <a className="mail" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <a className="site-footer__icon-link" href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Qunosis on LinkedIn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9V21H9z" />
            </svg>
          </a>
          <a className="site-footer__icon-link" href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Qunosis on Instagram">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <div className="site-footer__bar">
        <span>
          © {new Date().getFullYear()} {company.legalName} · {company.city}, {company.state}
        </span>
        <nav aria-label="Legal footer">
          <ul className="site-footer__legal">
            {legalPages.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
