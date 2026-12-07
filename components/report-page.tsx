import { ArrowUpRight, Mail, FileText, Clock3, MessageCircleQuestion } from "lucide-react";
import { SiteHeader, SiteFooter } from "./site";
import { PromoCountdown } from "./promo-countdown";
import { ReportSamples, ReportContents } from "./report-showcase";
import { sampleNote } from "@/lib/report-sample-note";
import { offerFor, REPORT_PROMO, promoSavingPct } from "@/lib/booking-shared";
import { bookingMoney } from "@/lib/booking-locale";
import { localPath, type Locale } from "@/lib/brand";

/** Report product detail page: what the PDF looks like, what it covers, how to get it. */
export function ReportPage({ locale = "ko" }: { locale?: Locale }) {
  const zh = locale === "zh-TW";
  const offer = offerFor("report");
  const won = (n: number) => bookingMoney(n, locale);
  const book = `${localPath(locale, "/book")}?product=report`;
  const steps = zh ? [
    ["留下出生資料與故事", "填寫出生年月日與時間、性別、電子郵件，再把想問的事寫下來。寫得越具體，答案就越貼近你。"],
    ["轉帳", "申請後依畫面上的帳戶轉帳。"],
    ["製作報告", "依你的命盤與故事撰寫約 20 頁報告，約需一天。"],
    ["用電子郵件收到 PDF", "寄到申請時留下的信箱，之後隨時可以再讀。"],
  ] : [
    ["출생 정보와 사연 남기기", "생년월일과 태어난 시간, 성별, 이메일을 적고 궁금한 것을 사연에 남겨요. 자세히 적을수록 답이 나에게 꼭 맞아져요."],
    ["입금하기", "신청 후 화면에 나오는 계좌로 입금해요."],
    ["리포트 제작", "명식과 사연을 함께 읽고 20쪽 안팎의 리포트로 써요. 약 하루가 걸려요."],
    ["이메일로 PDF 받기", "신청할 때 남긴 이메일로 보내드려요. 언제든 다시 꺼내 읽을 수 있어요."],
  ];
  const faq = zh ? [
    ["沒有特別的煩惱也可以申請嗎？", "可以。沒有寫故事時，會寫成涵蓋性格、工作、財運、感情、大運與開運法的綜合報告。"],
    ["不知道出生時間怎麼辦？", "可以勾選「我不知道出生時間」，以年、月、日三柱解讀。"],
    ["和一對一諮詢有什麼不同？", "報告不含 KakaoTalk 對話，只以文字整理。想直接對話時請選一對一諮詢（也包含報告）。"],
  ] : [
    ["뚜렷한 고민이 없어도 신청할 수 있나요?", "네. 사연이 짧거나 없으면 성향, 일, 돈, 연애, 대운, 개운법을 모두 담은 종합 리포트로 써드려요."],
    ["태어난 시간을 몰라도 되나요?", "괜찮아요. '태어난 시간을 몰라요'에 체크하면 연·월·일 세 기둥으로 풀어요."],
    ["1:1 상담과는 무엇이 다른가요?", "리포트는 카카오톡 대화 없이 글로만 받아요. 직접 이야기하고 싶다면 1:1 상담을 골라주세요. 상담에도 리포트가 포함돼요."],
  ];
  return <><SiteHeader locale={locale} /><main id="main-content" tabIndex={-1} className="report-page">
    <section className="shell report-page-hero">
      <div>
        <p className="eyebrow">{zh ? "DON SSAEM · 專屬八字報告" : "돈쌤 · 맞춤 사주 리포트"}</p>
        <h1>{zh ? <>問的事，<br /><em>都在一份報告裡回答。</em></> : <>궁금한 것마다,<br /><em>리포트 한 권으로 답해요.</em></>}</h1>
        <p className="hero-description">{zh
          ? "讀完你的命盤與故事，把結婚時機、適合的人、工作、財運、健康與明年流向，寫成約 20 頁的 PDF 報告，以電子郵件寄給你。"
          : "명식과 사연을 함께 읽고 결혼 시기, 잘 맞는 사람, 일과 돈, 건강, 내년 흐름까지 20쪽 안팎의 PDF로 정리해 이메일로 보내드려요."}</p>
        <dl className="report-facts">
          <div><FileText size={20} aria-hidden="true" /><dt>{zh ? "約 20 頁 PDF" : "20쪽 안팎 PDF"}</dt><dd>{zh ? "九個主題" : "아홉 가지 주제"}</dd></div>
          <div><MessageCircleQuestion size={20} aria-hidden="true" /><dt>{zh ? "逐題回答" : "질문마다 답"}</dt><dd>{zh ? "先給結論" : "결론부터 먼저"}</dd></div>
          <div><Clock3 size={20} aria-hidden="true" /><dt>{zh ? "約一天" : "약 하루"}</dt><dd>{zh ? "電子郵件寄送" : "이메일로 받아요"}</dd></div>
        </dl>
      </div>
      <div className="report-price-card">
        <p className="service-price-condition">{offer.promo && <span className="promo-badge">{zh ? REPORT_PROMO.labelZh : REPORT_PROMO.label}</span>}{zh ? "同意匿名行銷使用時" : "마케팅 활용 동의 시"}</p>
        <div className="service-price">{offer.promo && <s className="service-regular-price">{won(offer.was)}</s>}<strong>{won(offer.marketing)}</strong>{offer.promo && <span className="service-saving">{zh ? `${promoSavingPct()}% OFF` : `${promoSavingPct()}% 할인`}</span>}</div>
        <p className="service-base-price">{zh ? `未同意時 ${won(offer.base)}・原價 ${won(offer.regular)}` : `미동의 시 ${won(offer.base)} · 정가 ${won(offer.regular)}`}</p>
        {offer.promo && <PromoCountdown locale={locale} />}
        <a className="primary-button" href={book}>{zh ? "申請八字報告" : "사주 리포트 신청하기"}<ArrowUpRight size={18} /></a>
        <p className="service-discount">{zh ? "同意將故事與解讀隱去姓名及個資後用於行銷，即可享有折扣。" : "이름·개인정보를 가린 사연과 풀이를 마케팅 후기·콘텐츠로 활용하는 데 동의하면 적용돼요."}</p>
      </div>
    </section>

    <section className="shell report-page-samples" aria-labelledby="samples-title">
      <div className="section-heading"><div><p className="section-kicker">{zh ? "實際寄出的報告" : "실제로 보내드린 리포트"}</p><h2 id="samples-title">{zh ? "收到的報告長這樣。" : "이런 리포트를 받아요."}</h2></div></div>
      <ReportSamples locale={locale} />
      <p className="report-sample-note">{sampleNote(zh)}</p>
    </section>

    <section className="shell report-page-contents" aria-labelledby="contents-title">
      <div><p className="section-kicker">{zh ? "報告內容" : "리포트에 담기는 것"}</p><h2 id="contents-title">{zh ? <>從性格到明年，<br />九個主題。</> : <>타고난 성향부터 내년까지,<br />아홉 가지 주제.</>}</h2>
        <p>{zh ? "每一頁的標題就是結論。時期以實際日期寫出，所有頁面的判斷彼此一致。" : "쪽마다 제목이 곧 결론이에요. 시기는 실제 날짜로 적고, 모든 쪽의 판정이 서로 같아요."}</p></div>
      <ReportContents locale={locale} />
    </section>

    <section className="shell report-page-steps" aria-labelledby="steps-title">
      <h2 id="steps-title">{zh ? "收到報告的方式" : "받아보는 방법"}</h2>
      <ol className="consultation-timeline">{steps.map(([title, body], i) => <li key={title}><span className="timeline-number" aria-hidden="true">{i + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
    </section>

    <section className="shell report-page-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{zh ? "常見問題" : "자주 묻는 질문"}</h2>
      {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>

    <section className="shell report-page-cta">
      <Mail size={28} strokeWidth={1.5} aria-hidden="true" />
      <p>{zh ? "把想問的事寫下來，答案會寄到你的信箱。" : "궁금한 것을 적어주세요. 답은 이메일로 도착해요."}</p>
      <div className="hero-actions"><a className="primary-button" href={book}>{zh ? "申請八字報告" : "사주 리포트 신청하기"}<ArrowUpRight size={18} /></a><a className="outline-button" href={`${localPath(locale, "/book")}?product=consultation`}>{zh ? "預約一對一諮詢" : "1:1 상담 예약"}</a></div>
    </section>
  </main><SiteFooter locale={locale} /></>;
}
