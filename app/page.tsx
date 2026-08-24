import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

const services = [
  "Geschäftsmodell & Wirtschaftlichkeit",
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
    text: "Finanzplanung, Kalkulation und Prozesse, an denen sich der Betrieb steuern lässt.",
  },
  {
    title: "Interior Design",
    text: "Raumkonzepte, die zur Marke passen und die Fläche ausnutzen.",
  },
  {
    title: "Küchenplanung",
    text: "Wege und Produktionstechnik, ausgelegt auf den Durchsatz, der tatsächlich anfällt.",
  },
  {
    title: "Grafikdesign",
    text: "Schild, Karte, digitaler Auftritt: überall dieselbe Marke.",
  },
  {
    title: "SoMedia & PR",
    text: "Sichtbarkeit in den Kanälen, in denen Ihre Gäste ohnehin unterwegs sind.",
  },
  {
    title: "IT & Software",
    text: "Kasse, Warenwirtschaft, Schnittstellen und KI-gestützte Abläufe.",
  },
  {
    title: "Innenausbau",
    text: "Ladenbau durch Handwerksbetriebe, die solche Projekte schon gebaut haben.",
  },
  {
    title: "Küchenroboter",
    text: "Automatisierung dort, wo Menge und Wirtschaftlichkeit sie tragen. Und nur dort.",
  },
];

const evidence = [
  {
    title: "Hotellerie",
    text: "Wir systematisieren die Gastronomie in Hotels: Abläufe, Kalkulation, Personalmodell und Schulung, über mehrere Standorte hinweg.",
  },
  {
    title: "Über 30 Jahre",
    text: "Aus eigenen Betrieben und der Begleitung hunderter Konzepte in Gastronomie, Hotellerie und Gemeinschaftsverpflegung.",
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
          <p className="eyebrow">Gastronomie & Hotellerie</p>
          <h1 id="hero-title">
            <span className="highlight">Food & Beverage</span>, das sich rechnet.
          </h1>
          <p className="lead">
            Für Hotels, Gemeinschaftsverpflegung, Betreiber und Immobilieneigentümer.
            Wir bauen F&B-Betriebe, die auch dann laufen, wenn der Küchenchef wechselt.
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
                F&B Heroes ist eine Beratung für Gastronomie, Hotellerie und
                Gemeinschaftsverpflegung. Vier Fälle kommen immer wieder: ein Betrieb,
                der sich wirtschaftlich nicht rechnet. Ein Konzept, das noch nicht steht.
                Eine Fläche, die eine Nutzung braucht. Ein Küchenteam, das neu aufgestellt
                gehört.
              </p>
              <p>
                Wir fangen mit der Rechnung an, nicht mit der Karte. Die beste Karte hilft
                nicht, wenn Wareneinsatz, Personalkosten und Miete am Ende nicht
                zusammengehen. Steht die Rechnung, folgen Konzept, Küche, Personal und
                Technik. Dahinter stehen über 30 Jahre eigene Betriebe und begleitete
                Projekte.
              </p>
              <p>
                Für Eigentümer, Projektentwickler und Asset Manager lösen wir das
                Flächenproblem mit einem Konzept: Welche Nutzung trägt diese Fläche, was
                muss sie können, was bringt sie an Miete und Frequenz, und wer kann sie
                betreiben. Diese Fragen gehören an den Anfang der Planung, nicht ans Ende.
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
            Beraten reicht nicht, irgendwann wird gebaut. Das übernehmen Fachbetriebe,
            mit denen wir eingespielt sind. Nach der Analyse stellen wir das Team zusammen,
            das zu den technischen und operativen Anforderungen passt – Systemküche,
            Hybrid oder Robotic.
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
          <p className="curation">Für jede Aufgabe ein eigenes Team – nicht immer dasselbe.</p>
        </section>

        <section className="section wrap" aria-labelledby="evidence-title">
          <p className="section-number" aria-hidden="true">03</p>
          <h2 id="evidence-title">Woher wir das wissen</h2>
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
            <h2 id="contact-title">Schreiben Sie uns, was ansteht.</h2>
            <p className="lead">
              Eine kurze Mail reicht. Wir melden uns und sagen Ihnen, ob wir die Richtigen
              dafür sind.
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

