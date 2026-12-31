export const profileText =
  "R-MANACは、大阪・堺を拠点に活動するアコギ・ループアーティスト。 アコースティックギターとルーパーを使い、ギター、コーラス、パーカッションをその場で重ねながら、ひとりでバンドのような音像を作るライブスタイルで活動しています。\n\nパニック障害を経験し、一度は思うように動けない時期もありましたが、今は音楽を通して、自分の足で少しずつ表現を取り戻しています。 音楽を競争や順位ではなく、聴く人と響き合うものとして届けたいと考えています。";

export const siteMeta = {
  name: "R-MANAC",
  tagline: "一人で奏でる、無限に広がる音の冒険",
  base: "大阪・堺を拠点に活動するアコギ・ループアーティスト。",
};

// Keep in date order (oldest first). After visibleUntil, an entry moves to "過去のライブ".
export const upcomingLives = [
  {
    id: "sakai-goon-20260718",
    date: "2026.07.18（土）",
    title: "堺轟音（堺東 Goith 22nd ANNIVERSARY SP!!）",
    venue: "堺東 Goith",
    time: "OPEN 18:00 / START 18:30",
    price: "ADV ¥2,800 / DOOR ¥3,300（1D ¥700別）",
    visibleUntil: "2026-07-19T00:00:00+09:00",
  },
  {
    id: "tone-control-20260814",
    date: "2026.08.14（金）",
    title: "TONE CONTROL",
    venue: "BAR TONE8.0 + BASEMENT GALLERY",
    performers: "Urey / R-MANAC / ボンスケ / ウメヤマカズユキ",
    time: "OPEN 19:00 / START 19:30",
    price: "CHARGE ¥2,500（1D別）",
    visibleUntil: "2026-08-15T00:00:00+09:00",
  },
  {
    id: "rolling-balls8-20260911",
    date: "2026.09.11（金）",
    title: "Rolling Balls8 Vol.57",
    venue: "Live Bar Balls8",
    time: "OPEN 18:30 / START 19:00",
    price: "CHARGE ¥2,500 + 1D（¥600）",
    flyerAsset: "nextLiveFlyer",
    visibleUntil: "2026-09-12T00:00:00+09:00",
  },
  {
    id: "tobira-thursday-night-20261001",
    date: "2026.10.01（木）",
    title: "TOBIRA Thursday Night",
    performers: "黒猫のミヤ / R-MANAC / andmore",
    time: "OPEN 18:30 / START 19:00",
    price: "Music charge ¥2,400（1D別）",
    visibleUntil: "2026-10-02T00:00:00+09:00",
  },
  {
    id: "breaking-the-wall-7-20270131",
    date: "2027.01.31（日）",
    title: "BREAKING THE WALL 7 -NEW YEAR PARTY-",
    venue: "堺東Goith",
    performers: "From The EAST / super animal adventures / モグラ480 / TOUCH YOU / R-MANAC",
    time: "OPEN 16:30 / START 17:00",
    price: "前売り（予約）¥2,000 / 当日 ¥2,500（入場時に別途1ドリンク ¥700）",
    notes: [
      "小・中・高校生は1ドリンク代 ¥700のみ（要予約）。未就学児は無料です。",
      "前売りチケットの取り置きは各出演者・会場で受け付けています。",
    ],
    flyerAsset: "breakingTheWall7",
    visibleUntil: "2027-02-01T00:00:00+09:00",
  },
];

export function isLiveVisible(live, now = Date.now()) {
  return now < new Date(live.visibleUntil).getTime();
}

// Lives whose date has passed move to the "past appearances" list automatically.
export function getPastLives(now = Date.now()) {
  return upcomingLives.filter((live) => !isLiveVisible(live, now)).reverse();
}

export const socialLinks = [
  ["Instagram", "ライブ情報や写真、活動の記録をまとめています。", "フォローする", "https://www.instagram.com/iamrmanac/"],
  ["X", "ライブ告知や近況、日々の交流を投稿しています。", "フォローする", "https://x.com/iamrmanac"],
  ["YouTube", "ライブ映像や弾き語り、想いを公開しています。", "見る", "https://www.youtube.com/@iamrmanac"],
  ["TikTok", "パニック障害の発信や、ライブの一部を投稿。", "フォローする", "https://www.tiktok.com/@rmanac"],
];
