import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="logo" href="/" aria-label="F&B Heroes – Startseite">
          <span className="logo-primary">
            F<span>&amp;</span>B
          </span>
          <span className="logo-secondary">Heroes</span>
        </Link>
        <nav className="header-contact" aria-label="Kontakt-Navigation">
          <a className="header-email" href="mailto:hallo@fbheroes.com">
            hallo@fbheroes.com
          </a>
          <Link className="button button-small" href="/#kontakt">
            Kontakt
          </Link>
        </nav>
      </div>
    </header>
  );
}

