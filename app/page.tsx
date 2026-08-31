import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

const services = [
  "Strategie&Geschäftsmodell",
  "Konzeptentwicklung",
  "F&B im Hotel",
  "Gemeinschaftsverpflegung",
  "Fläche & Projektentwicklung",
  "Betrieb & Personal",
  "Küchen- und Systemtechnik",
];

const competencies = [
  {
    title: "Finance",
    text: "Finanzplanung, Kalkulation und Reportings, an denen sich der Betrieb steuern lässt.",
  },
  {
    title: "Interior Design",
    text: "Raumkonzepte, abgestimmt auf Marke, Betriebsablauf und Sitzplatzkapazität.",
  },
  {
    title: "Küchenplanung",
    text: "Wege und Produktionstechnik, ausgelegt auf den kalkulierten Durchsatz.",
  },
  {
    title: "Grafikdesign",
    text: "CI, Beschilderung, Karte und digitaler Auftritt in einem Erscheinungsbild.",
  },
  {
    title: "Social Media & PR",
    text: "Sichtbarkeit für Standort und Marke in den relevanten Kanälen.",
  },
  {
    title: "IT & Software",
    text: "Kasse, Warenwirtschaft, Schnittstellen und Reporting.",
  },
  {
    title: "Innenausbau",
    text: "Ladenbau durch Handwerksbetriebe, die auf Gastronomie spezialisiert sind.",
  },
  {
    title: "Küchenroboter",
    text: "Automatisierung, wo Menge und Wirtschaftlichkeit sie tragen. Ob das der Fall ist, rechnen wir vorher.",
  },
];

const evidence = [
  {
    title: "Hotellerie",
    text: "F&B über mehrere Häuser hinweg systematisiert: Abläufe, Kalkulation, Personalmodell, Schulung.",
  },
  {
    title: "Über 30 Jahre",
    text: "Aus eigenen Betrieben und der Begleitung hunderter Konzepte in Gastronomie, Hotellerie und Gemeinschaftsverpflegung.",
  },
  {
    title: "Eigene Betriebe",
    text: "10+ Betriebe selbst geführt, von Highstreet, Hotel bis Travel und Eventlocation. Wir kennen die Zahlen aus der Betreiberrolle.",
  },
  {
    title: "Technik & Automatisierung",
    text: "4 Projekte mit Systemküche, Hybrid- oder Roboterlinien geplant und in Betrieb genommen.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="button-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-title">
          <p className="eyebrow">
            F&B Heroes – Beratung für Gastronomie, Hotellerie und
            Gemeinschaftsverpflegung
          </p>
          <h1 id="hero-title">
            Beratung für wirtschaftliche <span className="highlight">F&B-Konzepte</span>
          </h1>
          <p className="lead">
            F&B Heroes entwickelt Geschäftsmodelle, Konzepte und Betriebsstrukturen für
            Hotelgruppen, Betreiber, Gemeinschaftsverpfleger und Immobilieneigentümer.
            Wir rechnen den Betrieb durch, bevor die Karte steht, und richten ihn so ein,
            dass er auch dann läuft, wenn der Küchenchef wechselt.
          </p>
          <div className="hero-actions">
            <a className="button" href="mailto:hallo@fbheroes.com">
              Anfrage per E-Mail
              <ArrowIcon />
            </a>
            <a className="button button-ghost" href="#leistungen">
              Was wir machen
            </a>
          </div>
        </section>

        <section className="section wrap" id="leistungen" aria-labelledby="services-title">
          <div className="two-column">
            <div>
              <p className="section-number" aria-hidden="true">01</p>
              <h2 id="services-title">Was wir machen</h2>
            </div>
            <div className="body-copy">
              <p>
                F&B Heroes berät Gastronomie, Hotellerie, Gemeinschaftsverpflegung und
                Projektentwicklung. Vier Aufgaben wiederholen sich:
              </p>
              <ul className="task-list">
                <li>Ein Betrieb rechnet sich nicht.</li>
                <li>Ein Konzept steht noch nicht.</li>
                <li>Eine Fläche braucht eine Nutzung.</li>
                <li>Ein Küchenteam muss neu aufgestellt werden.</li>
              </ul>
              <p>
                Wir fangen mit der Rechnung an, nicht mit der Karte. Wareneinsatz,
                Personalkosten und Miete entscheiden, was ein Konzept überhaupt tragen
                kann. Steht das Geschäftsmodell, folgen Konzept, Küche, Personal und
                Technik in dieser Reihenfolge. Dahinter stehen über 30 Jahre eigene
                Betriebe und begleitete Projekte.
              </p>
              <p>
                Für Eigentümer, Projektentwickler und Asset Manager beantworten wir die
                Flächenfrage: Welche Nutzung trägt die Fläche, was muss sie baulich und
                technisch können, welche Miete und Frequenz sind realistisch, und wer kommt
                als Betreiber infrage. Diese Fragen gehören in die Planungsphase, denn
                später lassen sie sich nur noch teuer korrigieren.
              </p>
              <p>
                Standard und Eigenständigkeit schließen sich dabei nicht aus. Je sauberer
                Kalkulation, Beschaffung, Produktion und Schulung geregelt sind, desto
                größer wird der Spielraum für das, was einen Betrieb an seinem Standort
                unterscheidet. Das System hält den Betrieb stabil; die Handschrift entsteht
                darüber.
              </p>
              <div className="tags" aria-label="Leistungsschwerpunkte">
                {services.map((service) => (
                  <span className="tag" key={service}>{service}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="netzwerk" aria-labelledby="network-title">
          <p className="section-number" aria-hidden="true">02</p>
          <h2 id="network-title">Umsetzungskompetenz für jedes System</h2>
          <p className="section-intro">
            Nach der Beratung wird gebaut. Das übernehmen Fachbetriebe, mit denen wir seit
            Jahren zusammenarbeiten. Wir stellen das Team nach den technischen und
            operativen Anforderungen des Projekts zusammen — Systemküche, Hybrid oder
            Robotic.
          </p>
          <div className="cards">
            {competencies.map((item, index) => (
              <article className="card" key={item.title}>
                <span className="card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="curation">
            Welche Gewerke gebraucht werden, entscheidet das Projekt.
          </p>
        </section>

        <section className="section wrap" aria-labelledby="evidence-title">
          <p className="section-number" aria-hidden="true">03</p>
          <h2 id="evidence-title">Hintergrund</h2>
          <div className="cards evidence-cards">
            {evidence.map((item) => (
              <article className="card evidence-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" id="kontakt" aria-labelledby="contact-title">
          <div className="contact-panel">
            <p className="eyebrow contact-eyebrow">Direkter Kontakt</p>
            <h2 id="contact-title">Schreiben Sie uns, worum es geht.</h2>
            <p className="lead">
              Eine kurze Beschreibung der Aufgabe reicht. Sie erhalten eine Einschätzung,
              ob und in welcher Form wir weiterhelfen können.
            </p>
            <a className="button button-mint" href="mailto:hallo@fbheroes.com">
              E-Mail schreiben
              <ArrowIcon />
            </a>
            <div className="contact-grid">
              <div>
                <p className="contact-label">E-Mail</p>
                <a className="contact-value" href="mailto:hallo@fbheroes.com">
                  hallo@fbheroes.com
                </a>
              </div>
              <div>
                <p className="contact-label">Web</p>
                <a className="contact-value" href="https://www.fbheroes.com">
                  www.fbheroes.com
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
