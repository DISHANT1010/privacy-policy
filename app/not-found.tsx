export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="legal-hero" style={{ minHeight: "50vh" }}>
      <span className="eyebrow">404</span>
      <h1>
        Page not <em>found</em>
      </h1>
      <p className="lede">This page does not exist. Use the links above to view our legal documents.</p>
    </section>
  );
}
