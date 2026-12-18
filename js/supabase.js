/* GLOWLAB — Supabase 상품 데이터 연동 (읽기 전용, 선택 기능)
   설정이 비어 있거나 요청이 실패하면 내장 데이터를 그대로 쓰고, 성공하면 DB 값으로 덮어써요.
   덮어쓰는 항목: 상품명·가격·설명·배지. 나머지(성분·진단 매칭 등)는 코드의 값을 그대로 써요. */
(function () {
  var KB = window.KB, C = window.KB_SUPABASE || {};
  KB.dataSource = "builtin";
  if (!C.url || !C.anonKey) return;
  var base = C.url.replace(/\/+$/, "");
  fetch(base + "/rest/v1/products?select=id,name,price,description,flag&order=id", {
    headers: { apikey: C.anonKey, Authorization: "Bearer " + C.anonKey },
  })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
    .then(function (rows) {
      var n = 0;
      rows.forEach(function (r) {
        var p = KB.P(r.id);
        if (!p) return;
        if (typeof r.name === "string" && r.name.trim()) p.name = r.name.trim();
        if (Number.isFinite(r.price) && r.price > 0) p.price = Math.round(r.price);
        if (typeof r.description === "string" && r.description.trim()) p.desc = r.description.trim();
        if (typeof r.flag === "string") {
          p.flag = r.flag;
          p.orig = r.flag === "sale" ? Math.round(p.price / 0.8 / 100) * 100 : 0;
        }
        n++;
      });
      KB.dataSource = "supabase";
      KB.dataCount = n;
      if (KB.rerender) KB.rerender();
    })
    .catch(function (err) { console.warn("[GLOWLAB] Supabase 연결 실패, 내장 데이터를 써요:", err.message); });
})();
