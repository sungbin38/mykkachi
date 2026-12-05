/** Disclosure shown under report sample pages. Kept out of the client component so server pages can call it. */
export const sampleNote = (zh: boolean) => zh
  ? "範例取自 2026 年 12 月實際寄出、並同意匿名用於行銷的報告。姓名與出生資料已遮蔽，其餘內容以模糊處理。範例為韓文版，中文客戶會收到繁體中文報告。"
  : "2026년 12월에 실제로 보내드린 리포트 가운데 익명 마케팅 활용에 동의해 주신 분의 리포트예요. 이름과 출생 정보는 가리고 나머지 내용은 흐리게 처리했어요.";
