import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: "Impressum | F&B Heroes",
  description: "Impressum und Anbieterinformationen von F&B Heroes.",
  alternates: {
    canonical: "/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero wrap">
          <p className="eyebrow">Rechtliches</p>
          <h1>Impressum</h1>
          <p className="lead">
            Anbieterinformationen und rechtliche Hinweise zu F&B Heroes.
          </p>
          <Link className="back-link" href="/">
            <span aria-hidden="true">←</span> Zur Startseite
          </Link>
        </header>

        <section className="legal-section wrap" aria-labelledby="provider-title">
          <h2 id="provider-title">Angaben gemäß § 5 DDG</h2>
          <div className="imprint-grid legal-card-grid">
            <div>
              <p className="imprint-label">Anbieter</p>
              <p>
                Ploner Hospitality Consulting GmbH
                <br />
                Schnappbornweg 30
                <br />
                60599 Frankfurt am Main, Deutschland
              </p>
            </div>
            <div>
              <p className="imprint-label">Vertretung</p>
              <p>
                Geschäftsführer:
                <br />
                Jean-Georges Ploner
              </p>
            </div>
            <div>
              <p className="imprint-label">Register</p>
              <p>
                Registergericht: Amtsgericht Frankfurt am Main
                <br />
                Registernummer: HRB 45353
                <br />
                Steuernummer: 45 241 13772
              </p>
            </div>
            <div>
              <p className="imprint-label">Kontakt</p>
              <p>
                <a href="mailto:hallo@fbheroes.com">hallo@fbheroes.com</a>
                <br />
                <a href="https://www.fbheroes.com">www.fbheroes.com</a>
              </p>
            </div>
          </div>

          <div className="legal-copy legal-copy-expanded">
            <h3>Haftung für Inhalte</h3>
            <p>
              Wir sind für die eigenen Inhalte auf diesen Seiten nach den allgemeinen
              Gesetzen verantwortlich. Verpflichtungen zur Entfernung oder Sperrung der
              Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
              unberührt. Bei Bekanntwerden konkreter Rechtsverletzungen werden wir die
              betreffenden Inhalte umgehend entfernen.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte
              wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist der
              jeweilige Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>

            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
              Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors
              beziehungsweise Erstellers.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

