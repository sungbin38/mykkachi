export type Locale = "ko" | "zh-TW";
export const ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://mykkachi.com").replace(/\/$/, "");
export const homePath = (locale: Locale) => (locale === "ko" ? "/" : "/zh-TW");
export const localPath = (locale: Locale, path: string) =>
  `${locale === "ko" ? "" : "/zh-TW"}${path}`;
export const CONTACT_EMAIL = "hello@mykkachi.com";
export const BRAND = {
  name: "돈쌤",
  english: "DON SSAEM",
  handle: "mykkachi",
  taiwanHandle: "mykkachi.tw",
  slogan: "나를 알고 싶을 때, 내 사주에 물어봐요.",
  chinese: "想更了解自己時，問問自己的八字。",
};

// Owner's KakaoTalk channel (돈쌤). KAKAO_URL opens the 1:1 chat directly; the channel home is KAKAO_CHANNEL_URL.
export const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_xfeQxiX";
export const KAKAO_URL: string = `${KAKAO_CHANNEL_URL}/chat`;

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BRAND.name,
  alternateName: [BRAND.english, "돈쌤 사주", "Don 老師"],
  url: ORIGIN,
  inLanguage: ["ko-KR", "zh-Hant-TW"],
};

// Free self-reading entry points (section 05, nav, hero link). Off for now; the /read page itself stays reachable by URL.
export const FREE_READING_ENABLED = false;
/** 2026-12-05 운영자 지시: 대만(번체) 사이트는 일단 숨긴다. /zh-TW 는 next.config 에서 한국어 페이지로 돌려보낸다. */
export const ZH_ENABLED = false;
