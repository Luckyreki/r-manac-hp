import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, CalendarDays, Pause, Play } from "lucide-react";
import { releases } from "../data/music.js";
import { assets } from "../data/assets.js";
import { siteMeta } from "../data/site.js";
import { routeHref } from "../utils/routing.js";
import { LatestRelease, usePreview } from "./MusicPage.jsx";
import { LiveList } from "./LivePage.jsx";
import { ButtonLink } from "./PagePrimitives.jsx";

const slides = [
  [assets.photos.portrait, "R-MANAC アーティスト写真"],
  [assets.photos.liveStageWide, "ステージでギターを弾くR-MANAC"],
  [assets.photos.liveProjectionBlue, "青い照明の中で歌うR-MANAC"],
];

function Hero({ playerState }) {
  const { playing, failed, toggle } = playerState;
  const [slide, setSlide] = useState(0);
  const change = (step) => setSlide((current) => (current + step + slides.length) % slides.length);
  return (
    <section className={`hero slide-${slide}`} aria-label="R-MANAC">
      <div className="hero-image">
        <img key={slide} src={slides[slide][0]} alt={slides[slide][1]} fetchPriority="high" />
      </div>
      <div className="container hero-body">
        <div>
          <p className="eyebrow">
            <span className="signal" aria-hidden="true">
              {[7, 14, 21, 11, 27, 18, 8, 14, 6].map((height, i) => <i key={i} style={{ height }} />)}
            </span>
            Acoustic Loop Artist
          </p>
          <h1>{siteMeta.name}</h1>
          <p className="tagline">{siteMeta.tagline}</p>
          <div className="actions">
            {failed ? <ButtonLink href={releases[0].url}>Apple Music</ButtonLink> : (
              <button className="pill" onClick={toggle} title={releases[0].title + " / Apple Music 試聴"}>
                {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                {playing ? "Pause" : "Listen Now"}
              </button>
            )}
            <a className="pill outline" href={routeHref("/live")}><CalendarDays size={17} /> Live Schedule</a>
          </div>
        </div>
        <div className="hero-foot">
          <button className="scroll" onClick={() => document.getElementById("latest").scrollIntoView()}>
            <ArrowDown size={18} /> Scroll
          </button>
          <div className="controls">
            <span className="counter" aria-live="polite" aria-atomic="true">
              0{slide + 1}<span className="track"><i style={{ width: (slide + 1) * 100 / slides.length + "%" }} /></span>
              <span>0{slides.length}</span>
            </span>
            <button className="round" title="前の写真" aria-label="前の写真" onClick={() => change(-1)}><ArrowLeft /></button>
            <button className="round" title="次の写真" aria-label="次の写真" onClick={() => change(1)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TopPage() {
  const playerState = usePreview();
  return (
    <main>
      <Hero playerState={playerState} />
      <LatestRelease playerState={playerState} />
      <section className="container home-live">
        <div className="row-heading">
          <h2>Live</h2>
          <a className="text-link" href={routeHref("/live")}>ライブ情報 <ArrowRight size={18} /></a>
        </div>
        <LiveList firstOnly />
      </section>
      <section className="home-profile">
        <div className="container">
          <h2>Profile</h2>
          <p>{siteMeta.base}<br />ギター、コーラス、パーカッションをその場で重ね、<wbr />ひとりでバンドのような音を奏でる。</p>
          <ButtonLink href="/profile" outline>プロフィールを見る</ButtonLink>
        </div>
      </section>
    </main>
  );
}
