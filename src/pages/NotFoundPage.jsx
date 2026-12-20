import { ButtonLink, PageShell } from "./PagePrimitives.jsx";

export function NotFoundPage() {
  return (
    <PageShell title="404" subtitle="ページが見つかりません">
      <p>お探しのページは移動または削除された可能性があります。</p>
      <div className="actions">
        <ButtonLink href="/">トップへ戻る</ButtonLink>
        <ButtonLink href="/music" outline>楽曲を聴く</ButtonLink>
      </div>
    </PageShell>
  );
}
