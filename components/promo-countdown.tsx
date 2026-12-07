"use client";
import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import { reportPromoEnd } from "@/lib/booking-shared";
import type { Locale } from "@/lib/brand";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to the end of today's report special (next midnight KST; it resets every day). Renders a static deadline until mounted to avoid hydration drift. */
export function PromoCountdown({ locale = "ko", className = "" }: { locale?: Locale; className?: string }) {
  const zh = locale === "zh-TW";
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  const left = now === null ? null : Math.max(0, reportPromoEnd(now) - now);
  const s = left === null ? 0 : Math.floor(left / 1000);
  const clock = `${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  return <span className={`promo-countdown ${className}`.trim()} role="timer" aria-live="off">
    <Clock3 size={15} aria-hidden="true" />
    <span>{zh ? "今日特價結束倒數" : "오늘만 특가 마감까지"}</span>
    {left === null
      ? <strong>{zh ? "今天 23:59（韓國時間）" : "오늘 밤 23:59까지"}</strong>
      : <strong><span className="promo-dday">{zh ? "今天" : "TODAY"}</span>{clock}</strong>}
  </span>;
}
