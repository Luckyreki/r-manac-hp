import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigationItems } from "../data/navigation.js";
import { Socials } from "../pages/PagePrimitives.jsx";
import { routeHref } from "../utils/routing.js";

export function Header({ activePath }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className={open ? "mast open" : "mast"} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="container mast-row">
        <a className="signature" href={routeHref("/")} aria-label="R-MANAC トップ">R-MANAC</a>
        <button className="menu-toggle" ref={toggle} aria-label={open ? "閉じる" : "メニュー"}
          aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" aria-label="メインメニュー">
          {navigationItems.map(({ label, href }) => (
            <a key={href} href={routeHref(href)} onClick={() => setOpen(false)}
              aria-current={activePath === href ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <Socials />
      </div>
    </header>
  );
}
