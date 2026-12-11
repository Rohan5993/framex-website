import LegalPage from "../components/LegalPage";

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      description="Terms for using theframex.com and FrameX services."
      updated="December 11, 2026"
    >
      <section>
        <h2>1. Agreement</h2>
        <p>
          These Terms govern your use of theframex.com and related FrameX booking or contact flows. By using the site,
          you agree to them. If you do not agree, do not use the site. Paid work is covered by a separate agreement.
        </p>
      </section>

      <section>
        <h2>2. Use of the site</h2>
        <p>
          Use the site lawfully. Do not disrupt or abusively scrape it, submit false information, send spam, or infringe
          others&rsquo; rights. Site content is general information only—not legal or financial advice—and does not guarantee
          results. Booking a call does not create a client relationship until we agree in writing.
        </p>
      </section>

      <section>
        <h2>3. IP &amp; third parties</h2>
        <p>
          Site content and branding belong to FrameX or its licensors; do not copy or reuse without written permission
          except for personal viewing. Links to tools like LinkedIn, Cal.com, or analytics are governed by those
          providers&rsquo; own terms.
        </p>
      </section>

      <section>
        <h2>4. Liability</h2>
        <p>
          The site is provided &ldquo;as is.&rdquo; To the fullest extent permitted by law, FrameX disclaims warranties and is not
          liable for indirect or consequential damages from your use of the site. Total liability for website-related
          claims is limited to USD 100 or what you paid us for website-related services in the prior three months, if any.
          You agree to indemnify FrameX for claims arising from your misuse of the site or breach of these Terms.
        </p>
      </section>

      <section>
        <h2>5. Changes &amp; law</h2>
        <p>
          We may update these Terms; the date above shows the latest revision. Continued use means you accept the update.
          These Terms are governed by the laws of India. Questions:{" "}
          <a href="https://theframex.com/">theframex.com</a>.
        </p>
      </section>
    </LegalPage>
  );
}
