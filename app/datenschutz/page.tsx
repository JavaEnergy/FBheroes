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
          <p className="legal-status">Stand: 25. August 2026</p>

          <section aria-labelledby="privacy-overview">
            <h2 id="privacy-overview">1. Allgemeine Hinweise</h2>
            <p>
              Der Schutz personenbezogener Daten ist uns wichtig. Diese
              Datenschutzerklärung informiert Sie darüber, welche personenbezogenen Daten
              beim Besuch dieser Website und bei einer Kontaktaufnahme verarbeitet werden,
              zu welchen Zwecken dies geschieht und welche Rechte Ihnen zustehen.
            </p>
            <p>
              Personenbezogene Daten sind alle Informationen, die sich auf eine
              identifizierte oder identifizierbare natürliche Person beziehen. Dazu zählen
              beispielsweise Name, E-Mail-Adresse und IP-Adresse. Die Verarbeitung erfolgt
              im Einklang mit der Datenschutz-Grundverordnung (DSGVO) und den anwendbaren
              deutschen Datenschutzvorschriften.
            </p>
          </section>

          <section aria-labelledby="privacy-controller">
            <h2 id="privacy-controller">2. Verantwortlicher</h2>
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
            <h2 id="privacy-hosting">3. Hosting und Server-Logfiles</h2>
            <p>
              Diese Website wird über die Infrastruktur von Vercel bereitgestellt. Anbieter
              ist Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Bei jedem
              Aufruf können technisch erforderliche Daten in Server-Logfiles verarbeitet
              werden. Dazu gehören insbesondere IP-Adresse, Datum und Uhrzeit der Anfrage,
              aufgerufene Seite oder Datei, Referrer-URL, Browsertyp und Browserversion,
              Betriebssystem sowie Geräte- und Verbindungsinformationen.
            </p>
            <p>
              Die Verarbeitung erfolgt, um die Website sicher und zuverlässig auszuliefern,
              ihre dauerhafte Funktionsfähigkeit zu gewährleisten, Fehler zu analysieren und
              Angriffe oder Missbrauch abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
              DSGVO. Unser berechtigtes Interesse liegt im sicheren, stabilen und
              nutzerfreundlichen Betrieb dieser Website. Eine Zusammenführung dieser Daten
              mit Daten aus anderen Quellen durch uns findet nicht statt.
            </p>
            <p>
              Vercel verarbeitet Daten in unserem Auftrag beziehungsweise für die
              Bereitstellung seiner Dienste. Eine Verarbeitung in den USA und anderen
              Ländern außerhalb des Europäischen Wirtschaftsraums kann nicht ausgeschlossen
              werden. Vercel gibt an, für internationale Datenübermittlungen geeignete
              Garantien zu verwenden, darunter das EU-U.S. Data Privacy Framework und,
              soweit erforderlich, Standardvertragsklauseln. Weitere Informationen finden
              Sie in der{" "}
              <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noreferrer">
                Datenschutzerklärung von Vercel
              </a>
              .
            </p>
            <p>
              Server-Logdaten werden nur so lange gespeichert, wie dies für die genannten
              Zwecke oder aufgrund gesetzlicher Pflichten erforderlich ist. Die konkrete
              Speicherdauer richtet sich nach der Art des Protokolls, den
              Sicherheitserfordernissen und den Einstellungen des Hostingdienstes.
            </p>
          </section>

          <section aria-labelledby="privacy-contact">
            <h2 id="privacy-contact">4. Kontaktaufnahme per E-Mail</h2>
            <p>
              Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir Ihre E-Mail-Adresse,
              den Inhalt Ihrer Nachricht sowie alle von Ihnen freiwillig übermittelten
              Angaben. Die Daten werden verwendet, um Ihre Anfrage zu bearbeiten und
              mögliche Anschlussfragen zu beantworten. Die Übermittlung zusätzlicher Angaben
              ist freiwillig.
            </p>
            <p>
              Bezieht sich die Anfrage auf die Anbahnung oder Durchführung eines Vertrags,
              ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage. Bei allgemeinen Anfragen
              beruht die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO und unserem berechtigten
              Interesse an einer sachgerechten Kommunikation. Soweit eine gesetzliche
              Aufbewahrungspflicht besteht, ist Art. 6 Abs. 1 lit. c DSGVO die
              Rechtsgrundlage.
            </p>
            <p>
              Ihre Nachricht kann durch den von uns eingesetzten E-Mail-Dienstleister
              verarbeitet werden. Eine darüber hinausgehende Weitergabe erfolgt nur, wenn
              sie zur Bearbeitung Ihrer Anfrage erforderlich ist, eine gesetzliche Pflicht
              besteht oder Sie eingewilligt haben. Die Daten werden gelöscht, sobald die
              Anfrage abschließend bearbeitet ist und keine gesetzlichen
              Aufbewahrungspflichten oder sonstigen berechtigten Gründe für eine weitere
              Speicherung bestehen.
            </p>
          </section>

          <section aria-labelledby="privacy-tracking">
            <h2 id="privacy-tracking">5. Cookies, Analyse und Marketing</h2>
            <p>
              Diese Website setzt nach aktuellem technischem Stand keine Analyse- oder
              Marketingdienste wie Google Analytics, Meta Pixel, Hotjar, Vercel Analytics
              oder LinkedIn Insight Tag ein. Sie verwendet auch keine nicht technisch
              erforderlichen Cookies. Daher wird auf dieser Website derzeit kein
              Einwilligungsbanner angezeigt.
            </p>
            <p>
              Technisch notwendige Speicherungen oder Sicherheitsmechanismen des
              Hostingdienstes können nicht ausgeschlossen werden. Sie können Ihren Browser
              so einstellen, dass Cookies angezeigt, eingeschränkt oder gelöscht werden.
              Werden künftig einwilligungspflichtige Dienste eingesetzt, holen wir vor deren
              Aktivierung eine Einwilligung ein und aktualisieren diese
              Datenschutzerklärung.
            </p>
          </section>

          <section aria-labelledby="privacy-fonts">
            <h2 id="privacy-fonts">6. Schriftarten</h2>
            <p>
              Die auf dieser Website verwendete Schriftart wird lokal zusammen mit der
              Website ausgeliefert. Beim Seitenaufruf wird deshalb keine Verbindung zu
              Servern von Google Fonts aufgebaut.
            </p>
          </section>

          <section aria-labelledby="privacy-links">
            <h2 id="privacy-links">7. Externe Links</h2>
            <p>
              Diese Website kann Links zu externen Angeboten, beispielsweise LinkedIn,
              enthalten. Eine Verbindung zum jeweiligen Anbieter wird erst hergestellt, wenn
              Sie den Link aufrufen. Dabei können insbesondere Ihre IP-Adresse, der Zeitpunkt
              des Aufrufs und Informationen zu Ihrem Browser übermittelt werden. Für die
              Datenverarbeitung auf der Zielseite ist der jeweilige Anbieter verantwortlich.
            </p>
          </section>

          <section aria-labelledby="privacy-retention">
            <h2 id="privacy-retention">8. Speicherdauer und Löschung</h2>
            <p>
              Wir verarbeiten personenbezogene Daten nur so lange, wie dies für den
              jeweiligen Zweck erforderlich ist. Entfällt der Zweck, werden die Daten
              gelöscht oder anonymisiert, sofern keine gesetzlichen Aufbewahrungspflichten,
              die Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder andere
              zulässige Gründe eine weitere Speicherung erfordern. In diesem Fall wird die
              Verarbeitung auf den jeweiligen Zweck beschränkt.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights">9. Ihre Rechte</h2>
            <p>Nach Maßgabe der gesetzlichen Voraussetzungen haben Sie insbesondere das Recht auf:</p>
            <ul className="legal-list">
              <li>Bestätigung, ob wir personenbezogene Daten über Sie verarbeiten,</li>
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
            <p>
              Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren.
              Zuständig für Unternehmen mit Sitz in Hessen ist insbesondere der{" "}
              <a
                href="https://datenschutz.hessen.de/"
                target="_blank"
                rel="noreferrer"
              >
              Der Hessische Beauftragte für Datenschutz und Informationsfreiheit
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="privacy-automated-decisions">
            <h2 id="privacy-automated-decisions">
              10. Automatisierte Entscheidungen und Profiling
            </h2>
            <p>
              Bei der Nutzung dieser Website findet keine automatisierte
              Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO
              statt.
            </p>
          </section>

          <section aria-labelledby="privacy-security">
            <h2 id="privacy-security">11. Datensicherheit</h2>
            <p>
              Wir treffen angemessene technische und organisatorische Maßnahmen, um
              personenbezogene Daten vor Verlust, Missbrauch und unbefugtem Zugriff zu
              schützen. Die Übertragung dieser Website erfolgt verschlüsselt über HTTPS.
              Dennoch kann bei Datenübertragungen im Internet kein absoluter Schutz
              garantiert werden.
            </p>
          </section>

          <section aria-labelledby="privacy-updates">
            <h2 id="privacy-updates">12. Aktualisierung dieser Erklärung</h2>
            <p>
              Wir passen diese Datenschutzerklärung an, wenn sich die Website, die
              eingesetzten Dienste, die Datenverarbeitungen oder die rechtlichen
              Anforderungen ändern. Die jeweils aktuelle Fassung ist auf dieser Seite
              abrufbar.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
