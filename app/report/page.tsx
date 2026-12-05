import type { Metadata } from "next";
import { ReportPage } from "@/components/report-page";
export const metadata: Metadata = {
  title: "사주 리포트",
  description: "명식과 사연을 함께 읽고 결혼 시기, 잘 맞는 사람, 일과 돈, 대운, 내년 달별 흐름, 건강, 개운법까지 20쪽 안팎의 PDF로 답해요. 실제 리포트 예시와 담기는 내용, 받는 방법을 확인하세요.",
  alternates: { canonical: "/report", languages: { "ko-KR": "/report", "zh-TW": "/zh-TW/report" } },
};
export default function Page() { return <ReportPage />; }
