import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div className="footer-inner">
        <div>
          <strong>F&B Heroes</strong>
          <br />© 2026 F&B Heroes
        </div>
        <nav className="footer-links" aria-label="Rechtliche Links">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <a
            href="https://www.linkedin.com/company/fbheroes/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
