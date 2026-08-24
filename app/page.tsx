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
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="logo" href="#top" aria-label="F&B Heroes – Startseite">
            <span className="logo-primary">
              F<span>&amp;</span>B
            </span>
            <span className="logo-secondary">Heroes</span>
          </a>
          <nav className="header-contact" aria-label="Kontakt-Navigation">
            <a className="header-email" href="mailto:hallo@fbheroes.com">
              hallo@fbheroes.com
            </a>
            <a className="button button-small" href="#kontakt">
              Kontakt
            </a>
          </nav>
        </div>
      </header>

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

        <section className="imprint wrap" id="impressum" aria-labelledby="imprint-title">
          <p className="section-number" aria-hidden="true">04</p>
          <h2 id="imprint-title">Impressum</h2>
          <div className="imprint-grid">
            <div>
              <p className="imprint-label">Angaben gemäß § 5 TMG</p>
              <p>
                Ploner Hospitality Consulting GmbH<br />
                Schnappbornweg 30<br />
                60599 Frankfurt am Main, Deutschland
              </p>
            </div>
            <div>
              <p className="imprint-label">Geschäftsführer</p>
              <p>
                Vertretungsberechtigt:<br />
                Jean-Georges Ploner<br />
                Registergericht: Amtsgericht Frankfurt am Main<br />
                Registernummer: HRB 45353<br />
                Steuernummer: 45 241 13772
              </p>
            </div>
            <div>
              <p className="imprint-label">Kontakt</p>
              <p>
                <a href="mailto:hallo@fbheroes.com">hallo@fbheroes.com</a><br />
                <a href="https://www.fbheroes.com">www.fbheroes.com</a>
              </p>
            </div>
            <div>
              <p className="imprint-label">Texte</p>
              <p>Ploner Hospitality Consulting GmbH</p>
            </div>
          </div>

          <div className="legal-copy">
            <h3>Haftung für Inhalte</h3>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf
              diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10
              TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
              gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
              forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur
              Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen
              Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst
              ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
              Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte
              umgehend entfernen.
            </p>
            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte
              wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch
              keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
              jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten
              Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
              überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
              erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist
              jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
              Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
              entfernen.
            </p>
            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
              Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors
              bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
              nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite
              nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter
              beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
              Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
              bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <div className="footer-inner">
          <div>
            <strong>F&B Heroes</strong><br />
            © 2026 F&B Heroes
          </div>
          <nav className="footer-links" aria-label="Rechtliche Links">
            <a href="#impressum">Impressum</a>
            <span className="pending-link" title="Datenschutzerklärung folgt">
              Datenschutz
            </span>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}

