export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #E2DDD3", padding: "clamp(18px, 3vw, 32px) 0 clamp(22px, 4vw, 40px)" }}>
      <div className="fx-wrap" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "clamp(10px, 2vw, 18px)",
          }}
        >
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "clamp(14px, 3.6vw, 22px)", color: "#0C0E0D", flex: "0 0 auto" }}>
            Frame<span style={{ fontWeight: 700, color: "#FF5B2E" }}>X</span>
          </span>

          <span className="fx-label" style={{ fontSize: "clamp(7px, 1.9vw, 11px)", textAlign: "center", flex: "1 1 auto", minWidth: 0 }}>
            Positioning-to-Pipeline System for B2B Founders &amp; Firms
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "clamp(10px, 2vw, 16px)", flex: "0 0 auto" }}>
            <a
              href="https://www.linkedin.com/company/theframex"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FrameX on LinkedIn"
              style={{ display: "inline-flex", color: "#0C0E0D", lineHeight: 0 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="LinkedIn">
                <title>LinkedIn</title>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <span style={{ fontSize: "clamp(9px, 2.4vw, 13px)", color: "#5F5B53", whiteSpace: "nowrap" }}>
              &copy; {new Date().getFullYear()} FrameX
            </span>
          </div>
        </div>

        <nav
          aria-label="Legal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
          }}
        >
          <a href="/privacy" className="fx-label" style={{ fontSize: "clamp(7px, 1.5vw, 9px)", color: "#5F5B53", textDecoration: "none" }}>
            Privacy Policy
          </a>
          <span aria-hidden="true" style={{ fontSize: "clamp(7px, 1.5vw, 9px)", color: "#C4BFB5" }}>
            |
          </span>
          <a href="/terms" className="fx-label" style={{ fontSize: "clamp(7px, 1.5vw, 9px)", color: "#5F5B53", textDecoration: "none" }}>
            Terms &amp; Conditions
          </a>
        </nav>
      </div>
    </footer>
  );
}
