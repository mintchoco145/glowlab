/* GLOWLAB — 언어별 통화 표시
   번역기(KB.engines)의 결과에 남아 있는 원화 금액(₩12,000)을 현재 언어의 통화로 바꿔 줘요.
   가격 표시는 KB.won()이, 가격 구간·배송비 같은 고정 문장은 여기서 처리해요. */
(function () {
  var KB = window.KB;
  var w = function (n) { return KB.won(n); };
  var FIXED = {
    "1.5만원 미만": { en: function () { return "Under " + w(15000); }, ja: function () { return w(15000) + "未満"; }, zh: function () { return "未满" + w(15000); } },
    "1.5~2.5만원": { en: function () { return w(15000) + "–" + w(25000); }, ja: function () { return w(15000) + "～" + w(25000); }, zh: function () { return w(15000) + "~" + w(25000); } },
    "2.5만원 이상": { en: function () { return w(25000) + " and up"; }, ja: function () { return w(25000) + "以上"; }, zh: function () { return w(25000) + "以上"; } },
    "배송비 3,000원 (3만원 이상 무료)": {
      en: function () { return "Shipping " + w(3000) + " (free over " + w(30000) + ")"; },
      ja: function () { return "送料" + w(3000) + "（" + w(30000) + "以上で無料）"; },
      zh: function () { return "运费" + w(3000) + "（满" + w(30000) + "免运费）"; },
    },
  };
  ["en", "ja", "zh"].forEach(function (lang) {
    var base = KB.engines[lang];
    if (!base) return;
    KB.engines[lang] = function (text) {
      var key = String(text).replace(/\s+/g, " ").trim();
      var f = FIXED[key] && FIXED[key][lang];
      var out = f ? f() : base(text);
      /* 사전·규칙에 남은 원화 표기 → 현재 통화 */
      return out.replace(/₩(\d[\d,]*)/g, function (m, n) { return w(Number(n.replace(/,/g, ""))); });
    };
  });
})();
