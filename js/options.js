/* GLOWLAB — 상품 옵션 (컬러·호수·용량·구성 등) */
(function () {
  "use strict";
  const KB = window.KB;

  const SWATCH = (h, s, l) => `hsl(${h} ${s || 62}% ${l || 58}%)`;
  const r500 = (n) => Math.round(n / 500) * 500;
  const r100 = (n) => Math.round(n / 100) * 100;

  const COLORS = {
    lip: [["코랄 핑크", 8], ["로즈 우드", 348], ["베리 레드", 335], ["누드 브라운", 22], ["클래식 레드", 355]],
    cheek: [["피치", 18], ["코랄", 8], ["로즈", 350]],
    eye: [["웜 브라운", 24], ["쿨 모브", 290], ["뉴트럴 베이지", 34]],
    dye: [["내추럴 블랙", 25], ["다크 브라운", 25], ["브라운", 28], ["라이트 브라운", 32], ["애쉬 브라운", 30]],
    gelpolish: [["누드 핑크", 350], ["체리 레드", 352], ["코랄", 12], ["버건디", 345], ["라벤더", 270], ["스카이 블루", 205], ["민트", 160], ["블랙", 0]],
    polish: [["체리 레드", 352], ["더스티 핑크", 340], ["라벤더", 270], ["스카이 블루", 205], ["누드 베이지", 28]],
  };
  const SHADES = [["21호 라이트", 0], ["23호 내추럴", 0], ["25호 베이지", 0]];
  const SCENTS = [["우디", 25], ["플로럴", 330], ["시트러스", 55]];

  const VOLUME = ["toner", "serum", "cream", "cleanse", "sun", "shampoo", "hairtx", "scalp", "bwash", "blotion", "hand", "mencare", "menclean", "menhair", "bodymist", "homefrag", "sfoam", "dyecare", "rcare"];

  /* 상품의 옵션 그룹 목록. 각 항목: { v: 이름, d: 추가금액, h: 색(스와치용) } */
  KB.optionGroups = (p) => {
    const g = [];
    const sw = (key, label, list) => g.push({ key, label, swatch: true, items: list.map((x) => ({ v: x[0], d: 0, h: x[1] })) });
    const ch = (key, label, list) => g.push({ key, label, items: list.map((x) => ({ v: x[0], d: x[1] || 0 })) });
    if (COLORS[p.sub] && !(p.sub === "dye" && p.tone.length)) sw("color", "컬러", COLORS[p.sub]);
    else if (p.sub === "razor") ch("pack", "구성", [["본체 + 날 2개", 0], ["본체 + 날 4개", r500(p.price * 0.5)]]);
    else if (p.sub === "depil" || p.sub === "dyetool") ch("pack", "구성", [["1개", 0], ["2개 세트", r100(p.price * 1.7)]]);
    else if (p.sub === "base") ch("shade", "호수", SHADES);
    else if (p.sub === "diffuser") sw("scent", "향", SCENTS);
    else if (p.sub === "perfume" && p.id !== 102) ch("vol", "용량", [["30ml", 0], ["50ml", r500(p.price * 0.55)]]);
    else if (p.sub === "mask") ch("pack", "구성", [["10매", 0], ["20매", r100(p.price * 0.9)]]);
    else if (p.sub === "shake" && /파우더/.test(p.name)) ch("flavor", "맛", [["초코", 0], ["바닐라", 0], ["딸기", 0]]);
    else if (p.cat === "food") ch("pack", "구성", [["낱개", 0], ["10개 묶음", r100(p.price * 9)]]);
    else if (p.cat === "inner") ch("period", "구성", [["1개월분", 0], ["2개월분", r500(p.price * 0.9)]]);
    else if (VOLUME.indexOf(p.sub) >= 0) ch("vol", "용량", [["기본 용량", 0], ["대용량 (약 1.6배)", r500(p.price * 0.6)]]);
    return g;
  };

  /* 선택값: { groupKey: 값이름 }. 기본은 각 그룹의 첫 항목 */
  KB.defaultOpt = (p) => {
    const o = {};
    KB.optionGroups(p).forEach((gr) => { o[gr.key] = gr.items[0].v; });
    return o;
  };

  const find = (p, opt) => KB.optionGroups(p).map((gr) => {
    const it = gr.items.find((x) => x.v === (opt || {})[gr.key]);
    return it ? { label: gr.label, v: it.v, d: it.d } : null;
  }).filter(Boolean);

  KB.unitPrice = (p, opt) => p.price + find(p, opt).reduce((a, x) => a + x.d, 0);
  KB.optText = (p, opt) => find(p, opt).map((x) => x.v).join(" · ");
  KB.optKey = (p, opt) => p.id + "|" + find(p, opt).map((x) => x.v).join("/");
})();
