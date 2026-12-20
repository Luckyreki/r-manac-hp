import { assets } from "../data/assets.js";
import { profileText } from "../data/site.js";
import { ButtonLink, PageShell } from "./PagePrimitives.jsx";

export function ProfilePage() {
  return (
    <PageShell title="Profile" subtitle="プロフィール">
      <div className="columns bio">
        <img src={assets.photos.portrait} alt="R-MANAC アーティスト写真" />
        <div>
          <p className="label">アール・マナック</p>
          <h2>R-MANAC</h2>
          {profileText.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="actions">
            <ButtonLink href="/music">音楽を聴く</ButtonLink>
            <ButtonLink href="/contact" outline>出演依頼</ButtonLink>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
