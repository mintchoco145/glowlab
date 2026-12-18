/* Supabase 연결 설정 (선택). 비워 두면 사이트에 내장된 가상 상품 데이터를 그대로 써요.
   url / anonKey 는 Supabase 대시보드 > Project Settings > API 에 있는 값이에요.
   ⚠️ anon(public) 키만 넣으세요. service_role 키는 절대 넣거나 GitHub에 올리면 안 돼요. */
window.KB_SUPABASE = {
  url: "https://uqcnxdltdsbrsdsiisir.supabase.co",
  anonKey: "sb_publishable_Uz0usdD1jFglhqFQRvFlnQ_ysRkjBsI", // 공개용(publishable) 키 — RLS로 읽기 전용
};
