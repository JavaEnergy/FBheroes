import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: "Datenschutz | F&B Heroes",
  description: "Datenschutzerklärung von F&B Heroes.",
  alternates: {
    canonical: "/datenschutz",
  },
};

export default function DatenschutzPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero wrap">
          <p className="eyebrow">Rechtliches</p>
          <h1>Datenschutz</h1>
          <p className="lead">
            Hier erfahren Sie, welche personenbezogenen Daten beim Besuch dieser Website
            verarbeitet werden.
          </p>
          <Link className="back-link" href="/">
            <span aria-hidden="true">←</span> Zur Startseite
          </Link>
        </header>

        <article className="legal-section legal-prose wrap">
          <p className="legal-status">Stand: 24. August 2026</p>

          <section aria-labelledby="privacy-controller">
            <h2 id="privacy-controller">1. Verantwortlicher</h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p>
              <strong>Ploner Hospitality Consulting GmbH</strong>
              <br />
              Schnappbornweg 30
              <br />
              60599 Frankfurt am Main, Deutschland
              <br />
              E-Mail: <a href="mailto:hallo@fbheroes.com">hallo@fbheroes.com</a>
            </p>
          </section>

          <section aria-labelledby="privacy-hosting">
            <h2 id="privacy-hosting">2. Hosting und Server-Logfiles</h2>
            <p>
              Diese Website wird über Vercel bereitgestellt. Anbieter ist Vercel Inc., 440
              N Barranca Avenue #4133, Covina, CA 91723, USA. Beim Aufruf der Website können
              technisch erforderliche Informationen verarbeitet werden, insbesondere
              IP-Adresse, Datum und Uhrzeit der Anfrage, aufgerufene Seite, Referrer,
              Browsertyp, Betriebssystem sowie Geräte- und Verbindungsinformationen.
            </p>
            <p>
              Die Verarbeitung erfolgt, um die Website sicher und zuverlässig auszuliefern,
              Fehler zu erkennen und Missbrauch abzuwehren. Rechtsgrundlage ist Art. 6 Abs.
              1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und
              funktionsfähigen Betrieb dieser Website.
            </p>
            <p>
              Vercel kann Daten in den USA verarbeiten. Für internationale Übermittlungen
              sieht Vercel geeignete Schutzmechanismen wie das EU-U.S. Data Privacy
              Framework und Standardvertragsklauseln vor. Weitere Informationen finden Sie
              in der{" "}
              <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">
                Datenschutzerklärung von Vercel
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="privacy-contact">
            <h2 id="privacy-contact">3. Kontaktaufnahme per E-Mail</h2>
            <p>
              Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir Ihre E-Mail-Adresse,
              den Inhalt Ihrer Nachricht und die von Ihnen freiwillig übermittelten Angaben,
              um Ihre Anfrage zu beantworten. Geht es um die Anbahnung oder Durchführung
              eines Vertrags, ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage. Bei
              allgemeinen Anfragen erfolgt die Verarbeitung auf Grundlage unseres
              berechtigten Interesses an der Beantwortung von Anfragen gemäß Art. 6 Abs. 1
              lit. f DSGVO.
            </p>
            <p>
              Wir löschen die Daten, sobald die Anfrage abschließend bearbeitet ist, sofern
              keine gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe für eine
              weitere Speicherung bestehen.
            </p>
          </section>

          <section aria-labelledby="privacy-tracking">
            <h2 id="privacy-tracking">4. Cookies, Analyse und Schriftarten</h2>
            <p>
              Diese Website setzt nach aktuellem Stand keine Analyse- oder Marketingdienste
              ein und verwendet keine nicht technisch erforderlichen Cookies. Die verwendete
              Schriftart wird lokal zusammen mit der Website ausgeliefert; beim Seitenaufruf
              wird deshalb keine Verbindung zu Google Fonts aufgebaut.
            </p>
          </section>

          <section aria-labelledby="privacy-links">
            <h2 id="privacy-links">5. Externe Links</h2>
            <p>
              Diese Website enthält Links zu externen Angeboten, beispielsweise LinkedIn.
              Erst wenn Sie einen solchen Link aufrufen, werden Daten an den jeweiligen
              Anbieter übertragen. Für die Datenverarbeitung auf der Zielseite ist der
              jeweilige Anbieter verantwortlich.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights">6. Ihre Rechte</h2>
            <p>Nach Maßgabe der gesetzlichen Voraussetzungen haben Sie insbesondere das Recht auf:</p>
            <ul className="legal-list">
              <li>Auskunft über Ihre verarbeiteten personenbezogenen Daten,</li>
              <li>Berichtigung unrichtiger oder unvollständiger Daten,</li>
              <li>Löschung oder Einschränkung der Verarbeitung,</li>
              <li>Datenübertragbarkeit,</li>
              <li>Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen,</li>
              <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft sowie</li>
              <li>Beschwerde bei einer Datenschutzaufsichtsbehörde.</li>
            </ul>
            <p>
              Zur Ausübung Ihrer Rechte genügt eine E-Mail an{" "}
              <a href="mailto:hallo@fbheroes.com">hallo@fbheroes.com</a>.
            </p>
          </section>

          <section aria-labelledby="privacy-updates">
            <h2 id="privacy-updates">7. Aktualisierung dieser Erklärung</h2>
            <p>
              Wir passen diese Datenschutzerklärung an, wenn sich die Website, die
              eingesetzten Dienste oder die rechtlichen Anforderungen ändern.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

