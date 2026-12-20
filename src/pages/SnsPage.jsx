import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "../data/site.js";
import { BrandIcon, PageShell } from "./PagePrimitives.jsx";

export function SnsPage() {
  return (
    <PageShell title="SNS" subtitle="公式アカウント">
      {socialLinks.map(([name, description, , href]) => (
        <a className="network" key={name} href={href} target="_blank" rel="noreferrer">
          <BrandIcon name={name} />
          <h2>{name}</h2>
          <p>{description}</p>
          <ArrowUpRight />
        </a>
      ))}
    </PageShell>
  );
}
