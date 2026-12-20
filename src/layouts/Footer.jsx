import { ArrowUp } from "lucide-react";
import { Socials } from "../pages/PagePrimitives.jsx";
import { navigationItems } from "../data/navigation.js";
import { routeHref } from "../utils/routing.js";

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <a className="signature" href={routeHref("/")}>R-MANAC</a>
          <nav aria-label="フッター">
            {navigationItems.map(({ href, label }) => <a key={href} href={routeHref(href)}>{label}</a>)}
          </nav>
          <Socials />
        </div>
        <div className="footer-row">
          <small>© {new Date().getFullYear()} R-MANAC</small>
          <button className="back" onClick={() => window.scrollTo(0, 0)}>Back to top <ArrowUp size={16} /></button>
        </div>
      </div>
    </footer>
  );
}
