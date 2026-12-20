import { ArrowUpRight } from "lucide-react";
import { ButtonLink, PageShell, contactEmail } from "./PagePrimitives.jsx";

export function MailForm({ children, compose }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const { subject, body } = compose(data);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={handleSubmit}>
      <label>お名前<input required name="name" autoComplete="name" maxLength={80} pattern=".*\S.*" /></label>
      {children}
      <button className="pill" type="submit">メールを作成 <ArrowUpRight size={18} /></button>
      <p>メールアプリで内容を確認し、送信してください。<br />宛先　<a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
    </form>
  );
}

function composeContact({ name, email, category, message }) {
  return {
    subject: `【お問い合わせ】${category}`,
    body: `R-MANAC お問い合わせ\n\nお名前: ${name}\nメールアドレス: ${email}\nお問い合わせ種別: ${category}\n\n${message}`,
  };
}

export function ContactPage() {
  return (
    <PageShell title="Contact" subtitle="お問い合わせ">
      <div className="columns">
        <div className="copy">
          <h2>出演依頼・制作のご相談</h2>
          <p>ライブやイベントへの出演、サポート演奏、楽曲提供、コラボレーションなど、お気軽にご相談ください。</p>
          <p>ライブのチケットは、公演ごとの予約ページからお申し込みいただけます。</p>
          <ButtonLink href="/live" outline>ライブ情報へ</ButtonLink>
        </div>
        <MailForm compose={composeContact}>
          <label>メールアドレス<input type="email" required name="email" autoComplete="email" /></label>
          <label>お問い合わせ種別
            <select name="category">
              {["出演依頼", "ライブ予約", "音源制作", "その他"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>メッセージ<textarea required name="message" rows={5} /></label>
        </MailForm>
      </div>
    </PageShell>
  );
}
