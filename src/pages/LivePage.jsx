import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { assets } from "../data/assets.js";
import { getPastLives, isLiveVisible, upcomingLives, socialLinks } from "../data/site.js";
import { ButtonLink, PageShell } from "./PagePrimitives.jsx";

function useLiveTime() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = window.setInterval(refresh, 30000);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  return now;
}

export function useLives() {
  const now = useLiveTime();
  return upcomingLives.filter((live) => isLiveVisible(live, now))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function LiveDetails({ live }) {
  const flyer = assets.photos[live.flyerAsset];
  return (
    <div className="show-details">
      {flyer && (
        <a href={flyer} target="_blank" rel="noreferrer" title="フライヤーを拡大">
          <img alt={live.title + " フライヤー"} src={flyer} />
        </a>
      )}
      <div>
        <p className="label">{live.date}</p>
        <h2>{live.title}</h2>
        {live.venue && <p>{live.venue}</p>}
        {live.performers && <p>出演：{live.performers}</p>}
        <p>{live.time}</p>
        <p>{live.price}</p>
        {live.notes?.map((note) => <p key={note}>{note}</p>)}
      </div>
    </div>
  );
}

export function LiveList({ firstOnly = false }) {
  const lives = useLives();
  if (!lives.length) {
    const instagram = socialLinks.find(([name]) => name === "Instagram")[3];
    return (
      <div className="show-row">
        <p>次のライブは決まり次第、こちらとSNSでお知らせします。</p>
        <ButtonLink href={instagram} outline>Instagram</ButtonLink>
      </div>
    );
  }
  return (firstOnly ? lives.slice(0, 1) : lives).map((live) => (
    <article key={live.id} className="show-row">
      <LiveDetails live={live} />
      <ButtonLink href={`/reserve?event=${live.id}`}>チケット予約</ButtonLink>
    </article>
  ));
}

const gallery = [
  [assets.photos.liveProjectionRed, "赤い背景のステージでマイクを持つR-MANAC"],
  [assets.photos.liveStageWide, "ステージでギターを弾くR-MANAC"],
  [assets.photos.liveBlueGuitar, "青い照明を浴びて歌うR-MANAC"],
  [assets.photos.liveRedCloseup, "弾き語りをするR-MANAC"],
];

export function LivePage() {
  const past = getPastLives(useLiveTime());
  const dialog = useRef(null);
  const [current, setCurrent] = useState(gallery[0]);
  return (
    <PageShell title="Live" subtitle="ライブ情報">
      <LiveList />
      {past.length > 0 && (
        <details className="archive">
          <summary>過去のライブ</summary>
          {past.map((live) => (
            <article key={live.id}>
              <p className="date">{live.date}</p>
              <div>
                <h3>{live.title}</h3>
                {live.venue && <p>{live.venue}</p>}
                {live.performers && <p>出演：{live.performers}</p>}
              </div>
            </article>
          ))}
        </details>
      )}
      <section className="subsection">
        <h2>Live Photos</h2>
        <div className="gallery">
          {gallery.map(([src, alt]) => (
            <button key={src} title="写真を拡大" onClick={() => {
              setCurrent([src, alt]);
              dialog.current.showModal();
            }}>
              <img src={src} alt={alt} loading="lazy" />
            </button>
          ))}
        </div>
        <dialog ref={dialog} aria-label="ライブ写真" onClick={() => dialog.current.close()}>
          <button className="round" title="閉じる" aria-label="閉じる"><X /></button>
          <img src={current[0]} alt={current[1]} />
        </dialog>
      </section>
    </PageShell>
  );
}
