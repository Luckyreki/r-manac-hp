import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siInstagram, siX, siYoutube, siTiktok, siSpotify, siApplemusic } from "simple-icons";
import { socialLinks } from "../data/site.js";
import { routeHref } from "../utils/routing.js";

export const contactEmail = "rmanac0805@gmail.com";
const icons = {
  Instagram: siInstagram, X: siX, YouTube: siYoutube,
  TikTok: siTiktok, Spotify: siSpotify, "Apple Music": siApplemusic,
};

export function BrandIcon({ name }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d={icons[name].path} />
    </svg>
  );
}

export function Socials() {
  return (
    <div className="socials">
      {socialLinks.map(([name, , , href]) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" title={name} aria-label={name}>
          <BrandIcon name={name} />
        </a>
      ))}
    </div>
  );
}

export function ButtonLink({ href, children, outline = false }) {
  const external = href.startsWith("https:");
  return (
    <a href={routeHref(href)} className={outline ? "pill outline" : "pill"}
      target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {children}
      {external ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
    </a>
  );
}

export function PageShell({ title, subtitle, children }) {
  return (
    <main className="container inner">
      <div className="page-title">
        <h1>{title}</h1>
        <p className="label">{subtitle}</p>
      </div>
      {children}
    </main>
  );
}
