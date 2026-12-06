"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { legalPages } from "@/lib/site";

/**
 * Header in the www.qunosis.com style: wordmark, uppercase links, theme toggle,
 * hamburger under 900px. Links are limited to the three legal pages.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("qunosis-theme", next);
    } catch {
      /* storage unavailable – preference simply isn't remembered */
    }
  };

  return (
    <header className="site-nav" data-open={open ? "true" : "false"}>
      <a className="site-nav-brand" href="/privacy-policy" aria-label="Qunosis Solutions LLP – Privacy Policy">
        <span className="brand-dot" aria-hidden="true" />
        Qunosis
      </a>

      <nav aria-label="Legal">
        <ul className="site-nav-links" id="site-nav-links">
          {legalPages.map((item) => {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <a
                  className={`site-nav-link${current ? " is-active" : ""}`}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="site-nav-actions">
        <button type="button" className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle light and dark theme">
          <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
        <button
          type="button"
          className="icon-btn site-nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
