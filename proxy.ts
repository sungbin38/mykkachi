import { NextResponse, type NextRequest } from "next/server";
import { ZH_ENABLED } from "@/lib/brand";

/**
 * Send visitors whose browser prefers Chinese to the Taiwan (zh-TW) pages.
 * A language picked with the header switcher is kept in the `lang` cookie and always wins.
 * Only pages with a zh-TW counterpart are redirected; journal articles are not (not every one is translated).
 */
const COUNTERPART = new Set(["/", "/book", "/report", "/reviews", "/journal", "/read"]);

export function prefersChinese(acceptLanguage: string | null) {
  const top = (acceptLanguage || "")
    .split(",")
    .map((part) => { const [tag, ...params] = part.trim().split(";"); const q = params.find((p) => p.trim().startsWith("q=")); return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) || 0 : 1 }; })
    .filter((l) => l.tag && l.tag !== "*")
    .sort((a, b) => b.q - a.q)[0];
  return !!top && top.tag.startsWith("zh");
}

export function proxy(request: NextRequest) {
  if (!ZH_ENABLED) return NextResponse.next();
  const { pathname, search } = request.nextUrl;
  if (!COUNTERPART.has(pathname)) return NextResponse.next();
  const chosen = request.cookies.get("lang")?.value;
  if (chosen === "ko") return NextResponse.next();
  if (chosen !== "zh-TW" && !prefersChinese(request.headers.get("accept-language"))) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/zh-TW" : `/zh-TW${pathname}`;
  url.search = search;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = { matcher: ["/", "/book", "/report", "/reviews", "/journal", "/read"] };
