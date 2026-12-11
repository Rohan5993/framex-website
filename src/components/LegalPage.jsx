import { useMemo } from "react";
import Footer from "./Footer";
import { usePageMeta } from "../hooks/usePageMeta";

export default function LegalPage({ title, path, description, updated, children }) {
  const canonical = `https://theframex.com${path}`;
  const fullTitle = `${title} | FrameX`;

  const jsonLd = useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: fullTitle,
        description,
        url: canonical,
        isPartOf: { "@id": "https://theframex.com/#website" },
        dateModified: updated,
        inLanguage: "en",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://theframex.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: canonical,
          },
        ],
      },
    ],
    [canonical, description, fullTitle, title, updated]
  );

  usePageMeta({
    title: fullTitle,
    description,
    canonical,
    ogType: "article",
    jsonLd,
  });

  return (
    <div className="fx fx-js" id="fxRoot">
      <div className="fx-body">
        <header
          style={{
            borderBottom: "1px solid #E2DDD3",
            padding: "18px 0",
            background: "#FAF8F4",
            position: "sticky",
            top: 0,
            zIndex: 20,
          }}
        >
          <div className="fx-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <a href="/" style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 22, color: "#0C0E0D", textDecoration: "none" }} aria-label="FrameX home">
              Frame<span style={{ fontWeight: 700, color: "#FF5B2E" }}>X</span>
            </a>
            <a href="/" className="fx-label" style={{ textDecoration: "none", color: "#5F5B53" }}>
              Back to home
            </a>
          </div>
        </header>

        <nav className="fx-wrap" aria-label="Breadcrumb" style={{ paddingTop: 18 }}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", gap: 8, flexWrap: "wrap", fontSize: 13, color: "#5F5B53" }}>
            <li>
              <a href="/" style={{ color: "#5F5B53", textDecoration: "none" }}>Home</a>
            </li>
            <li aria-hidden="true">/</li>
            <li style={{ color: "#0C0E0D" }}>{title}</li>
          </ol>
        </nav>

        <main className="fx-sec" style={{ paddingTop: "clamp(20px, 3vw, 36px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <div className="fx-wrap" style={{ maxWidth: 720 }}>
            <p className="fx-label" style={{ margin: "0 0 10px" }}>Legal</p>
            <h1 className="fx-display fx-h2" style={{ margin: "0 0 8px" }}>{title}</h1>
            <p style={{ margin: "0 0 24px", fontSize: 13, color: "#5F5B53" }}>Last updated: {updated}</p>
            <div className="fx-legal-body">{children}</div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
