import { isFilePreview } from "../utils/routing.js";
import { useLives, LiveDetails } from "./LivePage.jsx";
import { MailForm } from "./ContactPage.jsx";
import { ButtonLink, PageShell } from "./PagePrimitives.jsx";

export function ReservePage() {
  const lives = useLives();
  const query = isFilePreview ? window.location.hash.split("?")[1] : window.location.search;
  const id = new URLSearchParams(query).get("event");
  const live = id ? lives.find((item) => item.id === id) : lives[0];

  function compose({ name, tickets }) {
    return {
      subject: `【チケット予約】${live.date} ${live.title}`,
      body: [
        "R-MANAC チケット予約", "",
        `公演: ${live.date} ${live.title}`,
        ...(live.venue ? [`会場: ${live.venue}`] : []),
        ...(live.performers ? [`出演: ${live.performers}`] : []),
        `時間: ${live.time}`, `料金: ${live.price}`, "",
        `お名前: ${name}`, `チケット枚数: ${tickets}枚`,
      ].join("\n"),
    };
  }

  return (
    <PageShell title="Reserve" subtitle="チケット予約">
      {live ? (
        <div className="columns">
          <LiveDetails live={live} />
          <MailForm key={live.id} compose={compose}>
            <label>チケット枚数<input name="tickets" type="number" min="1" max="20" required defaultValue="1" /></label>
          </MailForm>
        </div>
      ) : (
        <div className="show-row">
          <p>{id ? "この公演は現在予約を受け付けていません。" : "現在受付中の公演はありません。"}</p>
          <ButtonLink href="/live">ライブ情報へ戻る</ButtonLink>
        </div>
      )}
    </PageShell>
  );
}
