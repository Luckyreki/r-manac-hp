import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Pause, Play } from "lucide-react";
import { assets } from "../data/assets.js";
import { releases, musicLinks } from "../data/music.js";
import { routeHref } from "../utils/routing.js";
import { BrandIcon, PageShell } from "./PagePrimitives.jsx";

function Cover({ release }) {
  return <img width="600" height="600" src={`${import.meta.env.BASE_URL}assets/${release.cover}.jpg`} alt={release.title + " ジャケット"} />;
}

export function usePreview() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  function toggle() {
    const player = audio.current;
    if (player.paused) player.play().catch(() => setFailed(true));
    else player.pause();
  }
  return { audio, playing, setPlaying, failed, setFailed, progress, setProgress, toggle };
}

function Preview({ release, playerState }) {
  const { audio, playing, setPlaying, failed, setFailed, progress, setProgress, toggle } = playerState;
  const label = playing ? "試聴を一時停止" : "Apple Musicで試聴";
  if (failed) return <a href={release.url} className="text-link" target="_blank" rel="noreferrer">Apple Musicで聴く <ArrowUpRight size={16} /></a>;
  return (
    <div className="preview">
      <audio ref={audio} preload="none" src={release.preview}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={({ currentTarget: player }) => setProgress(player.currentTime / player.duration || 0)}
        onEnded={() => setProgress(0)} onError={() => setFailed(true)} />
      <button className="round" onClick={toggle} title={label} aria-label={label}>
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
      <span className="wave" aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => (
          <i key={i} className={i < progress * 48 ? "played" : ""}
            style={{ height: 5 + Math.round(Math.abs(Math.cos(i * 0.21) * Math.sin(2.3 * i)) * 30) }} />
        ))}
      </span>
    </div>
  );
}

export function LatestRelease({ full = false, playerState }) {
  const release = releases[0];
  return (
    <section className="release" id="latest">
      <div className="container release-body">
        <a className="cover" href={release.url} target="_blank" rel="noreferrer">
          <Cover release={release} />
        </a>
        <div className="release-info">
          <p className="label">Latest Release</p>
          <h2>{release.title}</h2>
          <p className="date">{release.date}　/　{release.type}</p>
          <div className="streaming">
            <a href={release.url} target="_blank" rel="noreferrer"><BrandIcon name="Apple Music" /> Apple Music</a>
            <a href={musicLinks.Spotify} target="_blank" rel="noreferrer"><BrandIcon name="Spotify" /> Spotify</a>
          </div>
        </div>
        <div className="release-side">
          <Preview release={release} playerState={playerState} />
          {!full && <a className="text-link" href={routeHref("/music")}>All Music <ArrowRight size={18} /></a>}
        </div>
      </div>
    </section>
  );
}

export function MusicPage() {
  const playerState = usePreview();
  return (
    <PageShell title="Music" subtitle="音源・ライブ映像">
      <LatestRelease full playerState={playerState} />
      <section id="discography" className="subsection">
        <div className="row-heading">
          <h2>Discography</h2>
          <a className="text-link" href={musicLinks["Apple Music"]} target="_blank" rel="noreferrer">Apple Music <ArrowUpRight size={16} /></a>
        </div>
        <div className="records">
          {releases.slice(1).map((release) => (
            <a key={release.cover} href={release.url} target="_blank" rel="noreferrer">
              <Cover release={release} />
              <h3>{release.title}<ArrowUpRight size={20} /></h3>
              <p className="date">{release.date}　/　{release.type}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="subsection" id="live-session">
        <h2>Live Session</h2>
        <a className="video" href={musicLinks.YouTube} target="_blank" rel="noreferrer">
          <img src={assets.photos.liveProjectionBlue} alt="" loading="lazy" />
          <span className="pill"><Play size={15} fill="currentColor" /> YouTubeで見る</span>
        </a>
      </section>
    </PageShell>
  );
}
