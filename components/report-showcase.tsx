"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, LockKeyhole } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import Image, { type StaticImageData } from "next/image";
import { localPath, type Locale } from "@/lib/brand";
import cover from "@/public/report-sample/cover.webp";
import answers from "@/public/report-sample/answers.webp";
import love from "@/public/report-sample/love.webp";
import monthly from "@/public/report-sample/monthly.webp";
import luck from "@/public/report-sample/luck.webp";

/**
 * Sample pages from a report actually sent in Dec 2026. The customer agreed to anonymous marketing use;
 * name, birth date, birth time and day pillar are masked, and pages showing the eight characters or ages are left out.
 * Below `keep` (share of page height) each image is blurred in the file itself, so the full text never ships.
 */
export const REPORT_SAMPLES: { src: StaticImageData; page: string; keep: number; title: [string, string]; body: [string, string] }[] = [
  { src: cover, keep: 0.70, page: "01", title: ["표지 · 한 줄 요약", "封面・一句話總結"], body: ["첫 장에서 이 사주의 핵심을 한 문장으로 말해요. 물어보신 질문도 함께 적어 둬요.", "第一頁用一句話說出命盤的核心，並列出你提出的問題。"] },
  { src: answers, keep: 0.31, page: "02", title: ["먼저 드리는 답", "先給你的答案"], body: ["사연에 적은 질문마다 결론부터 답해요. 결혼 시기와 잘 맞는 사람부터 직업, 사업, 돈, 건강, 내년까지 답을 한 쪽에 모았어요.", "針對故事裡的每個問題先給結論：結婚時機、適合的人、職業、創業、財運、健康與明年。"] },
  { src: love, keep: 0.36, page: "12", title: ["인연과 결혼의 시기", "緣分與婚姻的時機"], body: ["인연이 들어오는 달과 결혼운이 강한 해를 날짜 범위로 짚어요. 왜 그때인지 명식 근거도 같이 적어요.", "以日期區間指出緣分出現的月份與婚運最強的年份，並說明命盤依據。"] },
  { src: monthly, keep: 0.34, page: "17", title: ["내년 달별 흐름", "明年每月流向"], body: ["내년 열두 달을 절기 날짜로 나눠서 인연·일·돈이 가장 강한 달을 표시해요.", "把明年十二個月按節氣日期分開，標出緣分、工作、財運最強的月份。"] },
  { src: luck, keep: 0.42, page: "20", title: ["개운법 · 동네와 색", "開運法・居住環境與顏色"], body: ["나에게 맞는 동네와 바탕색·포인트색을 추천해요. 덜 맞는 색도 색 견본과 함께 알려 드려요.", "附上色票，推薦適合的居住環境、主色與點綴色，以及較不適合的顏色。"] },
];

/** What every report covers, in the order the pages appear. */
export const REPORT_CONTENTS: [string, string, string, string][] = [
  ["먼저 드리는 답", "사연에 적은 질문마다 결론부터 한 쪽에", "先給你的答案", "故事裡的每個問題，先在一頁給結論"],
  ["타고난 성향", "여덟 글자로 본 성격, 강점, 겉과 속", "天生的性格", "從八個字看性格、強項與內外差異"],
  ["일과 직업", "잘 맞는 일과 일하는 방식, 일의 전성기", "工作與職業", "適合的工作與做事方式、事業高峰"],
  ["돈", "돈이 들어오는 방식과 돈의 전성기", "財運", "賺錢的方式與財運高峰"],
  ["연애·결혼·궁합", "인연이 오는 때, 잘 맞는 사람의 일간", "感情・婚姻・合盤", "緣分到來的時機與合得來的日主"],
  ["대운 10년 흐름", "좋은 10년과 조심할 10년, 일과 돈이 가장 잘 풀리는 시기", "十年大運", "好的十年與要小心的十年、事業與財運高峰"],
  ["내년 달별 흐름", "열두 달 중 인연·일·돈이 강한 달", "明年每月流向", "十二個月裡緣分、工作、財運最強的月份"],
  ["건강", "오행으로 본 체질과 기력이 오르내리는 시기", "健康", "從五行看體質與精力起伏的時期"],
  ["개운법", "맞는 색·방향·공간·숫자·음식·사람", "開運法", "適合的顏色、環境、數字、植物與人"],
];

export function ReportSamples({ locale = "ko", limit }: { locale?: Locale; limit?: number }) {
  const zh = locale === "zh-TW";
  const items = limit ? REPORT_SAMPLES.slice(0, limit) : REPORT_SAMPLES;
  const [open, setOpen] = useState<number | null>(null);
  const cur = open === null ? null : items[open];
  const go = (d: number) => setOpen(i => i === null ? i : (i + d + items.length) % items.length);
  return <><div className="report-samples">
    {items.map((s, i) => <figure key={s.page} className="report-sample">
      <button type="button" className="report-sample-frame" onClick={() => setOpen(i)} aria-label={zh ? `放大第 ${s.page} 頁` : `${s.page}쪽 크게 보기`}>
        <Image src={s.src} alt={zh ? `八字報告範例第 ${s.page} 頁：${s.title[1]}（姓名與出生資料已遮蔽）` : `사주 리포트 예시 ${s.page}쪽: ${s.title[0]} (이름과 출생 정보는 가림)`} sizes="(max-width: 767px) 78vw, 300px" placeholder="blur" loading={i < 2 ? "eager" : "lazy"} />
        <span className="report-sample-lock" style={{ top: `${Math.round(s.keep * 100) + 6}%` }}><LockKeyhole size={13} aria-hidden="true" />{zh ? "其餘內容在報告裡" : "나머지는 리포트에서"}</span>
        <span className="report-sample-zoom" aria-hidden="true"><ZoomIn size={15} />{zh ? "放大" : "크게 보기"}</span>
      </button>
      <figcaption><span>{s.page}{zh ? " 頁" : "쪽"}</span><strong>{zh ? s.title[1] : s.title[0]}</strong><p>{zh ? s.body[1] : s.body[0]}</p></figcaption>
    </figure>)}
  </div>
  <Dialog open={open !== null} onOpenChange={(v) => { if (!v) setOpen(null); }}>
    <DialogContent className="report-viewer">{cur && <>
      <DialogTitle>{cur.page}{zh ? " 頁・" : "쪽 · "}{zh ? cur.title[1] : cur.title[0]}</DialogTitle>
      <DialogDescription>{zh ? cur.body[1] : cur.body[0]}</DialogDescription>
      <div className="report-viewer-page"><Image src={cur.src} alt="" sizes="(max-width: 767px) 92vw, 640px" /><span className="report-sample-lock" style={{ top: `${Math.round(cur.keep * 100) + 6}%` }}><LockKeyhole size={13} aria-hidden="true" />{zh ? "其餘內容在報告裡" : "나머지는 리포트에서"}</span></div>
      <div className="report-viewer-nav"><button type="button" onClick={() => go(-1)} aria-label={zh ? "上一頁" : "이전 쪽"}><ChevronLeft size={20} /></button><span>{(open ?? 0) + 1} / {items.length}</span><button type="button" onClick={() => go(1)} aria-label={zh ? "下一頁" : "다음 쪽"}><ChevronRight size={20} /></button></div>
      <a className="primary-button report-viewer-cta" href={`${localPath(locale, "/book")}?product=report`}>{zh ? "收到我的完整報告" : "내 리포트 전체 받아보기"}</a>
    </>}</DialogContent>
  </Dialog></>;
}

export function ReportContents({ locale = "ko" }: { locale?: Locale }) {
  const zh = locale === "zh-TW";
  return <ol className="report-contents">{REPORT_CONTENTS.map(([k, kd, z, zd]) => <li key={k}><strong>{zh ? z : k}</strong><span>{zh ? zd : kd}</span></li>)}</ol>;
}

