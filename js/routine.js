/* GLOWLAB — 나의 루틴 짜기 (진단 결과 → 아침·저녁 루틴 → 한 번에 담기) */
(function () {
  "use strict";
  const KB = window.KB, e = KB.esc, won = KB.won;

  const STEP = {
    cleanse: { name: "클렌징", am: "아침엔 순하게. 물 세안이나 약산성 클렌저로 가볍게 씻어요.", pm: "메이크업과 자외선 차단제를 꼼꼼히 지워 주세요." },
    toner: { name: "스킨·토너", any: "결을 정돈하고 다음 단계가 잘 스며들게 도와요." },
    serum: { name: "세럼·앰플", any: "내 고민에 맞는 활성 성분을 더하는 단계예요." },
    eyecare: { name: "아이케어", any: "눈가는 피부가 얇아서 가볍게 두드려 흡수시켜요." },
    cream: { name: "크림", any: "수분을 가두는 마무리 보습 단계예요." },
    neck: { name: "목 케어", any: "얼굴 크림을 바른 뒤 목까지 아래→위로 쓸어 올려 발라요." },
    sun: { name: "선케어", any: "아침 루틴의 마지막. 외출 30분 전에 바르고, 오래 밖에 있으면 덧발라요." },
    mask: { name: "마스크팩", any: "주 2~3회, 저녁 세안 후 토너 다음에 붙여요." },
    exfol: { name: "각질 케어", any: "손·발·팔꿈치처럼 거친 곳에 주 1~2회만 써요." },
    foot: { name: "풋케어", any: "씻은 뒤 물기를 닦고 발뒤꿈치까지 꼼꼼히 발라요." },
    deo: { name: "체취·데오", any: "샤워 후 물기를 완전히 말린 뒤 바르면 효과가 오래가요." },
    shampoo: { name: "샴푸", any: "두피를 손끝으로 문지르며 감고 충분히 헹궈요." },
    scalp: { name: "두피 케어", any: "샴푸 후 두피에 바르고 가볍게 마사지해요." },
  };

  const AM = ["cleanse", "toner", "serum", "cream", "sun"];
  const PM = ["cleanse", "toner", "serum", "cream"];

  const prof = () => KB.S.profile || {};
  const concerns = () => (prof().skin && prof().skin.concerns) || [];

  /* 단계별 후보: 진단 점수가 높은 순(진단이 없으면 인기순) */
  const cands = (sub) => KB.products.filter((p) => p.sub === sub && p.cat !== "men")
    .map((p) => ({ p, s: KB.score(p) })).sort((a, b) => b.s - a.s || a.p.id - b.p.id).map((x) => x.p).slice(0, 5);

  const pick = (sub) => {
    const list = cands(sub);
    if (!list.length) return null;
    const r = KB.S.routine || {};
    const idx = (r[sub] || 0) % list.length;
    return { p: list[idx], idx, n: list.length };
  };

  /* 루틴 전체 구성 */
  KB.buildRoutine = () => {
    const c = concerns();
    const am = AM.slice(), pm = PM.slice();
    if (c.indexOf("wrinkle") >= 0) { pm.splice(pm.indexOf("cream"), 0, "eyecare"); pm.push("neck"); }
    const weekly = ["mask"];
    if (c.indexOf("peel") >= 0) weekly.push("exfol", "foot");
    const extra = [];
    if (c.indexOf("odor") >= 0) extra.push("deo");
    if (prof().scalp) { extra.push("shampoo", "scalp"); }
    return { am, pm, weekly, extra };
  };

  KB.routineProducts = (rt) => {
    const seen = {}, out = [];
    [].concat(rt.am, rt.pm, rt.weekly, rt.extra).forEach((s) => {
      const x = pick(s);
      if (x && !seen[x.p.id]) { seen[x.p.id] = 1; out.push(x.p); }
    });
    return out;
  };

  const stepHtml = (sub, when, n) => {
    const x = pick(sub), st = STEP[sub];
    if (!x) return "";
    const p = x.p, m = KB.hasProfile() ? KB.match(p) : [];
    const desc = st[when] || st.any;
    const tags = m.map((t) => `<span class="tag">${e(t.t)}</span>`).join(" ");
    return `<li class="rt-step"><span class="rt-no">${n}</span>
      <a class="thumb" href="#/product/${p.id}" aria-label="${e(p.name)}">${KB.art(p)}</a>
      <div class="rt-body"><div class="rt-top"><b>${e(st.name)}</b>${tags}</div>
        <a class="pname" href="#/product/${p.id}">${e(p.name)}</a>
        <div class="rt-desc">${e(desc)}</div>
        <div class="rt-act"><span class="rt-price">${won(p.price)}</span>
          ${x.n > 1 ? `<button class="btn line sm" data-act="rt-swap" data-sub="${sub}" aria-label="${e(st.name)} 다른 상품으로 교체">다른 상품 (${x.idx + 1}/${x.n})</button>` : ""}
          <button class="btn sm" data-act="rt-add" data-id="${p.id}">담기</button></div></div></li>`;
  };

  const col = (title, list, when) => `<div class="box rt-col"><h3>${title}</h3><ol class="rt-list">${list.map((s, i) => stepHtml(s, when, i + 1)).join("")}</ol></div>`;

  KB.views.routine = () => {
    const rt = KB.buildRoutine(), ps = KB.routineProducts(rt);
    const total = ps.reduce((a, p) => a + p.price, 0);
    const has = KB.hasProfile();
    const head = has
      ? `<div class="me-card"><h3>내 진단 결과로 짠 루틴</h3><div class="me-row">${KB.ui.profileChips()}${concerns().map((c) => `<span class="chip pk">${e(KB.CONCERN[c])}</span>`).join("")}</div><p>피부·두피 진단과 고민에 맞는 상품을 단계별로 골랐어요. 마음에 안 들면 '다른 상품'으로 바꿔 보세요.</p></div>`
      : `<div class="me-card"><h3>아직 진단 전이에요</h3><p>지금은 인기 상품으로 기본 루틴을 보여드려요. 진단하면 내 피부·고민에 맞게 다시 짜 드려요.</p><a class="btn" href="#/diagnose/skin">피부 진단하고 맞춤 루틴 받기</a></div>`;
    const wk = `<div class="box"><h3>📅 주 1~3회 스페셜 케어</h3><ol class="rt-list">${rt.weekly.map((s, i) => stepHtml(s, "any", i + 1)).join("")}</ol></div>`;
    const ex = rt.extra.length ? `<div class="box"><h3>＋ 나만의 추가 케어</h3><p class="rt-note">진단에서 고른 고민·두피 타입에 맞춰 더했어요.</p><ol class="rt-list">${rt.extra.map((s, i) => stepHtml(s, "any", i + 1)).join("")}</ol></div>` : "";
    return {
      title: "나의 루틴", nav: "diagnose",
      html: `<div class="page"><div class="title-row"><h1>🗓️ 나의 루틴 짜기</h1><p>아침·저녁 순서대로 쓸 상품을 골라 한 번에 담을 수 있어요.</p></div>
        ${head}
        <div class="two">${col("☀️ 아침 루틴", rt.am, "am")}${col("🌙 저녁 루틴", rt.pm, "pm")}</div>
        ${wk}${ex}
        <div class="rt-bar"><div><small>루틴 상품 ${ps.length}개</small><b>${won(total)}</b></div><button class="btn" data-act="rt-addall">루틴 전체 담기</button></div>
        <p class="disclaimer">루틴은 참고용 예시이며 의학적 조언이 아니에요. 새 제품은 팔 안쪽에 먼저 테스트하고, 피부 이상이 있으면 사용을 멈추고 전문의와 상담하세요.</p>${KB.ui.footer()}</div>`,
    };
  };
})();
