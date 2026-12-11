import LegalPage from "../components/LegalPage";

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      description="How FrameX collects, uses, and protects personal information on theframex.com."
      updated="December 11, 2026"
    >
      <section>
        <h2>1. Overview</h2>
        <p>
          FrameX operates theframex.com and related booking or contact experiences. This policy covers what we collect,
          how we use it, and your choices.
        </p>
      </section>

      <section>
        <h2>2. What we collect</h2>
        <ul>
          <li>Details you submit when booking or contacting us (name, email, company, LinkedIn, notes).</li>
          <li>Usage and technical data (pages viewed, device/browser, referral, IP, cookies) via tools like Google Analytics.</li>
        </ul>
      </section>

      <section>
        <h2>3. How we use it</h2>
        <p>
          We use information to respond to inquiries, run and improve the site, measure traffic, communicate when you ask
          us to, and meet legal obligations. We do not sell personal information. We may share it with service providers
          (hosting, analytics, email, scheduling) only as needed, or if required by law.
        </p>
      </section>

      <section>
        <h2>4. Cookies, retention &amp; rights</h2>
        <p>
          Cookies support essential functions and analytics; you can control them in your browser. We keep data only as
          long as needed for these purposes, unless law requires longer. Depending on your location, you may request
          access, correction, deletion, or restriction via the contact options on{" "}
          <a href="https://theframex.com/">theframex.com</a>.
        </p>
      </section>

      <section>
        <h2>5. Other notes</h2>
        <p>
          Providers may process data outside your country. This site is for business users; we do not knowingly collect
          data from children. We may update this policy; the date above shows the latest revision.
        </p>
      </section>
    </LegalPage>
  );
}
