import type { Metadata } from "next";
import { ReportPage } from "@/components/report-page";
export const metadata: Metadata = {
  title: "八字報告",
  description: "讀完你的命盤與故事，把結婚時機、適合的人、工作與財運、大運、明年每月流向、健康與開運法寫成約 20 頁 PDF。查看報告範例、內容與收到方式。",
  alternates: { canonical: "/zh-TW/report", languages: { "ko-KR": "/report", "zh-TW": "/zh-TW/report" } },
};
export default function Page() { return <ReportPage locale="zh-TW" />; }
