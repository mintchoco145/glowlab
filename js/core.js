/* GLOWLAB core: 유틸, 저장소(localStorage), 상품 일러스트 */
(function () {
  const KB = (window.KB = window.KB || {});

  KB.esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* 언어별 통화. 모든 가격은 원화(KRW)로 저장하고, 화면에 보일 때만 고정 참고 환율로 환산해요(가상 금액).
     rate = 1단위(1달러·1엔·1위안)가 몇 원인지. */
  KB.CUR = {
    ko: { code: "KRW", rate: 1, dec: 0 },
    en: { code: "USD", rate: 1400, dec: 2, sym: "$" },
    ja: { code: "JPY", rate: 9, dec: 0, sym: "¥" },
    zh: { code: "CNY", rate: 195, dec: 2, sym: "¥" },
  };
  KB.won = (n) => {
    n = Number(n) || 0;
    const c = KB.CUR[KB.lang];
    if (!c || KB.lang === "ko") return n.toLocaleString("ko-KR") + "원";
    return c.sym + (n / c.rate).toLocaleString("en-US", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec });
  };
  /* 한국어가 아닐 때 장바구니·결제 화면에 붙는 환율 안내 (이미 그 언어라서 번역기를 거치지 않아요) */
  KB.curNote = () => {
    const c = KB.CUR[KB.lang];
    if (!c || KB.lang === "ko") return "";
    const r = c.rate.toLocaleString("en-US");
    const t = {
      en: "Prices are converted from KRW at a fixed reference rate (US$1 ≈ ₩" + r + "). Simulated amounts only.",
      ja: "価格はウォンを固定の参考レート（1円 ≈ ₩" + r + "）で換算した模擬金額です。",
      zh: "价格按固定参考汇率（1元 ≈ ₩" + r + "）由韩元换算，仅为模拟金额。",
    }[KB.lang];
    return '<p class="curnote" style="margin:8px 0 0;font-size:11.5px;color:var(--mute)" data-noi18n>' + t + "</p>";
  };
  KB.$ = (s, r) => (r || document).querySelector(s);
  KB.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- 저장소 (로그인 없이 브라우저에 저장) ---------- */
  const KEY = "glowlab.v1";
  const def = { profile: {}, wish: [], cart: [], recent: [], orders: [], searches: [], routine: {} };
  let S;
  try {
    S = Object.assign({}, def, JSON.parse(localStorage.getItem(KEY) || "{}"));
  } catch (e) {
    S = JSON.parse(JSON.stringify(def));
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  };
  KB.S = S;
  KB.save = save;

  KB.toast = (msg) => {
    const t = document.getElementById("toast");
    t.textContent = KB.tr ? KB.tr(msg) : msg;
    t.classList.add("show");
    clearTimeout(KB._tt);
    KB._tt = setTimeout(() => t.classList.remove("show"), 1900);
  };

  KB.isWish = (id) => S.wish.includes(id);
  KB.toggleWish = (id) => {
    const i = S.wish.indexOf(id);
    if (i >= 0) S.wish.splice(i, 1); else S.wish.unshift(id);
    save();
    return i < 0;
  };
  KB.sel = {}; // 상품 상세에서 고른 옵션 { 상품id: { 그룹: 값 } }
  /* 장바구니 항목은 상품 + 옵션 조합(k)으로 구분해요. */
  const keyOf = (c) => c.k || (c.k = KB.optKey(KB.P(c.id) || { id: c.id, sub: "", cat: "", price: 0 }, c.opt));
  KB.addCart = (id, qty, opt) => {
    qty = qty || 1;
    const p = KB.P(id);
    opt = Object.assign({}, opt || KB.defaultOpt(p)); // 화면의 선택값과 분리해서 저장
    const k = KB.optKey(p, opt);
    const it = S.cart.find((c) => keyOf(c) === k);
    if (it) it.qty = Math.min(20, it.qty + qty); else S.cart.push({ id, qty, opt, k });
    save();
  };
  KB.setQty = (k, qty) => {
    const it = S.cart.find((c) => keyOf(c) === k);
    if (!it) return;
    it.qty = Math.max(1, Math.min(20, qty));
    save();
  };
  KB.removeCart = (k) => { S.cart = S.cart.filter((c) => keyOf(c) !== k); save(); };
  KB.cartCount = () => S.cart.reduce((a, c) => a + c.qty, 0);
  KB.cartLines = () => S.cart.map((c) => {
    const p = KB.P(c.id);
    return p ? { p, qty: c.qty, k: keyOf(c), opt: KB.optText(p, c.opt), unit: KB.unitPrice(p, c.opt) } : null;
  }).filter(Boolean);
  KB.cartTotals = (lines) => {
    lines = lines || KB.cartLines();
    const sub = lines.reduce((a, l) => a + l.unit * l.qty, 0);
    const ship = sub === 0 || sub >= KB.FREE_SHIP ? 0 : 3000;
    return { sub, ship, total: sub + ship };
  };
  KB.FREE_SHIP = 30000;
  KB.pushRecent = (id) => {
    S.recent = [id].concat(S.recent.filter((x) => x !== id)).slice(0, 20);
    save();
  };
  KB.pushSearch = (q) => {
    q = q.trim();
    if (!q) return;
    S.searches = [q].concat(S.searches.filter((x) => x !== q)).slice(0, 8);
    save();
  };
  KB.setProfile = (key, val) => {
    S.profile[key] = Object.assign({}, val, { at: Date.now() });
    save();
  };
  KB.placeOrder = (info) => {
    const lines = KB.cartLines();
    const t = KB.cartTotals(lines);
    const id = "GL" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.floor(1000 + Math.random() * 9000);
    const order = {
      id, at: Date.now(), name: info.name, pay: info.pay,
      items: lines.map((l) => ({ id: l.p.id, name: l.p.name, opt: l.opt, qty: l.qty, price: l.unit })),
      sub: t.sub, ship: t.ship, total: t.total,
    };
    S.orders.unshift(order);
    S.cart = [];
    save();
    return order;
  };
  KB.resetAll = () => {
    Object.keys(def).forEach((k) => { S[k] = JSON.parse(JSON.stringify(def[k])); });
    save();
  };

  /* ---------- 상품 일러스트(가상 상품용 SVG) ---------- */
  const SHAPE_OF = {
    toner: "bottle", serum: "dropper", cream: "jar", cleanse: "tube", sun: "tube", mask: "mask",
    base: "compact", lip: "lip", eye: "palette", cheek: "palette",
    shampoo: "pump", scalp: "dropper", hairtx: "tube", bwash: "pump", blotion: "pump", hand: "tube",
    mencare: "bottle", menclean: "tube", shave: "tube", mensun: "tube", menbase: "compact", menhair: "pump", menstyle: "jar",
    eyecare: "dropper", neck: "jar", deo: "stick", foot: "tube", exfol: "jar",
    polish: "polish", gelsticker: "mask", nailcare: "stick", remover: "bottle", nailtool: "tool", pedi: "polish",
    carodor: "spray", caraircare: "device", carclean: "spray", hdevice: "dryer", heatcare: "spray",
    perfume: "perfume", bodymist: "spray", solid: "stick", homefrag: "spray", diffuser: "diffuser", carfrag: "pouch",
    razor: "tool", sfoam: "spray", depil: "tube", trimmer: "device", rcare: "tube", dye: "tube", bleach: "jar", dyecare: "pump", dyetool: "tool", gelpolish: "polish", nailart: "jar",
    protbar: "bar", shake: "jar", lowsugar: "pouch", diet: "pouch", drink: "bottle", nuts: "pouch",
    collagen: "pouch", vitamin: "pillbottle", probiotic: "pillbottle", hairnail: "pillbottle", relax: "pillbottle",
  };
  /* 제품 이미지: 스튜디오 사진풍으로 렌더링한 SVG (입체 음영·유리·금속 캡·반사광·라벨). 실제 제품 사진이 아닌 가상 이미지예요. */
  KB.art = (p) => {
    const h = p.hue, k = "a" + p.id;
    const base = `hsl(${h} 58% 52%)`, dark = `hsl(${h} 55% 28%)`, deep = `hsl(${h} 50% 18%)`, light = `hsl(${h} 72% 80%)`, mid = `hsl(${h} 62% 62%)`;
    const defs = [];
    const lg = (id, stops, v) => defs.push(`<linearGradient id="${k}${id}" ${v ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"'}>${stops.map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ""}/>`).join("")}</linearGradient>`);
    const rg = (id, stops, extra) => defs.push(`<radialGradient id="${k}${id}" ${extra || ""}>${stops.map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ""}/>`).join("")}</radialGradient>`);
    /* 재질: 색 원통, 흰 플라스틱, 금속 캡, 어두운 캡, 유리, 라벨 */
    lg("c", [[0, deep], [0.14, dark], [0.34, light], [0.5, base], [0.82, dark], [1, deep]]);
    lg("w", [[0, "#c4c7ce"], [0.28, "#ffffff"], [0.55, "#eceef2"], [1, "#b9bcc4"]]);
    lg("m", [[0, "#6f737b"], [0.22, "#eef0f3"], [0.45, "#a9adb5"], [0.7, "#f7f8fa"], [1, "#656970"]]);
    lg("d", [[0, `hsl(${h} 25% 10%)`], [0.3, `hsl(${h} 22% 40%)`], [0.55, `hsl(${h} 22% 20%)`], [1, `hsl(${h} 25% 8%)`]]);
    lg("g", [[0, `hsl(${h} 45% 70%)`, 0.55], [0.3, "#ffffff", 0.75], [0.6, `hsl(${h} 45% 82%)`, 0.5], [1, `hsl(${h} 40% 55%)`, 0.6]]);
    lg("l", [[0, "#e7e8ec"], [0.45, "#ffffff"], [1, "#d5d7dd"]]);
    lg("hl", [[0, "#fff", 0.0], [0.15, "#fff", 0.7], [1, "#fff", 0.05]], true);
    lg("bg", [[0, `hsl(${h} 30% 97%)`], [1, `hsl(${h} 22% 87%)`]], true);
    lg("fl", [[0, `hsl(${h} 18% 86%)`], [1, `hsl(${h} 16% 94%)`]], true);
    rg("sh", [[0, "#000", 0.42], [1, "#000", 0]]);
    rg("pn", [[0, light], [0.7, base], [1, dark]], 'cx="0.38" cy="0.35" r="0.75"');
    rg("ball", [[0, "#fff"], [0.3, light], [1, dark]], 'cx="0.4" cy="0.35" r="0.8"');
    const url = (s) => `url(#${k}${s})`;
    const brand = p.brandName || "";
    /* 라벨: 흰 인쇄면 + 브랜드명 + 색 띠 */
    const label = (x, y, w, hh, rx, size) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${rx || 2}" fill="${url("l")}"/><rect x="${x}" y="${y + hh - 3.2}" width="${w}" height="3.2" rx="1" fill="${base}"/><text x="${x + w / 2}" y="${y + hh / 2 - 0.5}" font-size="${size || 5.2}" font-weight="800" text-anchor="middle" fill="${dark}" style="font-family:inherit">${brand}</text><rect x="${x + w * 0.22}" y="${y + hh / 2 + 2.3}" width="${w * 0.56}" height="1.1" rx=".5" fill="#c9ccd3"/>`;
    const gloss = (x, y, w, hh, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${rx || w / 2}" fill="${url("hl")}"/>`;
    const SH = (w) => `<ellipse cx="60" cy="101" rx="${w}" ry="4.2" fill="${url("sh")}"/>`;
    const shapes = {
      bottle: () => `${SH(25)}<rect x="44" y="42" width="32" height="56" rx="10" fill="${url("c")}"/>${label(46, 62, 28, 24, 2, 5)}${gloss(47, 46, 4, 48)}<rect x="52" y="34" width="16" height="10" rx="2" fill="${url("m")}"/><rect x="50" y="22" width="20" height="14" rx="3" fill="${url("d")}"/>${gloss(52, 24, 3, 10, 1.5)}`,
      dropper: () => `${SH(24)}<rect x="45" y="52" width="30" height="46" rx="8" fill="${url("g")}"/><rect x="47" y="72" width="26" height="24" rx="6" fill="${base}" opacity=".55"/>${label(48, 64, 24, 20, 2, 4.4)}${gloss(48, 56, 3.5, 38)}<rect x="51" y="44" width="18" height="10" rx="2" fill="${url("m")}"/><path d="M52 44c0-12 2-24 8-24s8 12 8 24z" fill="${url("d")}"/>${gloss(55, 24, 3, 18, 1.5)}`,
      jar: () => `${SH(32)}<rect x="33" y="62" width="54" height="36" rx="9" fill="${url("w")}"/><rect x="33" y="76" width="54" height="8" fill="${base}" opacity=".9"/><text x="60" y="81.6" font-size="5.2" font-weight="800" text-anchor="middle" fill="#fff" style="font-family:inherit">${brand}</text>${gloss(37, 66, 4, 28)}<rect x="31" y="44" width="58" height="20" rx="6" fill="${url("m")}"/><rect x="31" y="44" width="58" height="6" rx="3" fill="#fff" opacity=".35"/>${gloss(35, 47, 4, 14, 2)}`,
      tube: () => `${SH(22)}<path d="M42 28h36l1 4-1 56H43l-1-56z" fill="${url("w")}"/><rect x="41" y="22" width="38" height="8" rx="2" fill="${url("w")}"/><path d="M43 24h34M43 27h34" stroke="#b9bcc4" stroke-width=".6"/><rect x="43" y="58" width="34" height="9" fill="${base}"/><text x="60" y="64.6" font-size="5" font-weight="800" text-anchor="middle" fill="#fff" style="font-family:inherit">${brand}</text><rect x="48" y="44" width="24" height="1.2" rx=".6" fill="#c2c5cc"/><rect x="48" y="48" width="18" height="1.2" rx=".6" fill="#c2c5cc"/>${gloss(46, 32, 4, 52)}<rect x="47" y="88" width="26" height="12" rx="3" fill="${url("d")}"/>${gloss(50, 90, 3, 8, 1.5)}`,
      pump: () => `${SH(25)}<rect x="42" y="48" width="36" height="50" rx="10" fill="${url("c")}"/>${label(44, 62, 32, 24, 2, 5.4)}${gloss(45, 52, 4.5, 42)}<rect x="52" y="42" width="16" height="8" rx="2" fill="${url("m")}"/><rect x="57" y="29" width="6" height="14" fill="${url("m")}"/><rect x="46" y="22" width="30" height="9" rx="3" fill="${url("d")}"/><rect x="72" y="24" width="10" height="4" rx="2" fill="${url("d")}"/>`,
      mask: () => `${SH(28)}<rect x="34" y="24" width="52" height="74" rx="5" fill="${url("c")}"/><rect x="34" y="24" width="52" height="7" rx="3" fill="#fff" opacity=".35"/><rect x="34" y="91" width="52" height="7" rx="3" fill="#fff" opacity=".35"/><path d="M34 27h52M34 94h52" stroke="#fff" stroke-width=".7" stroke-dasharray="1.2 1.2" opacity=".8"/>${label(41, 48, 38, 30, 3, 5.6)}<ellipse cx="60" cy="38" rx="9" ry="4" fill="#fff" opacity=".6"/>${gloss(37, 33, 4, 58)}`,
      compact: () => `${SH(34)}<ellipse cx="60" cy="66" rx="36" ry="31" fill="${url("m")}"/><ellipse cx="60" cy="65" rx="31" ry="26" fill="${url("d")}"/><ellipse cx="60" cy="64" rx="27" ry="22" fill="${url("pn")}"/><ellipse cx="60" cy="64" rx="15" ry="11" fill="#fff" opacity=".28"/><path d="M38 52q14-14 34-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/><text x="60" y="68" font-size="5.4" font-weight="800" text-anchor="middle" fill="#fff" opacity=".9" style="font-family:inherit">${brand}</text>`,
      lip: () => `${SH(18)}<rect x="46" y="62" width="28" height="36" rx="4" fill="${url("d")}"/>${gloss(49, 65, 3.5, 30, 1.7)}<rect x="46" y="57" width="28" height="7" rx="1.5" fill="${url("m")}"/><path d="M50 57V40l20-9v26z" fill="${url("c")}"/><path d="M50 40l20-9v5l-20 9z" fill="#fff" opacity=".3"/><rect x="54" y="82" width="12" height="1.2" fill="#fff" opacity=".6"/>`,
      palette: () => `${SH(38)}<rect x="22" y="40" width="76" height="52" rx="8" fill="${url("d")}"/><rect x="22" y="40" width="76" height="5" rx="2.5" fill="#fff" opacity=".18"/>${[[38, 58], [60, 58], [82, 58], [38, 77], [60, 77], [82, 77]].map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="8.5" fill="${[mid, "#f3e3d6", base, dark, light, `hsl(${(h + 30) % 360} 55% 60%)`][i]}"/><circle cx="${c[0] - 2.5}" cy="${c[1] - 3}" r="2.6" fill="#fff" opacity=".35"/>`).join("")}<text x="60" y="49.4" font-size="4.6" font-weight="800" text-anchor="middle" fill="#fff" opacity=".85" style="font-family:inherit">${brand}</text>`,
      perfume: () => `${SH(28)}<rect x="36" y="52" width="48" height="46" rx="11" fill="${url("g")}"/><rect x="39" y="70" width="42" height="26" rx="8" fill="${base}" opacity=".5"/>${label(46, 66, 28, 18, 2, 4.6)}${gloss(40, 56, 4.5, 38)}<rect x="53" y="44" width="14" height="9" rx="2" fill="${url("m")}"/><rect x="46" y="24" width="28" height="21" rx="4" fill="${url("m")}"/>${gloss(49, 27, 3.5, 15, 1.7)}`,
      diffuser: () => `${SH(28)}<g stroke="${dark}" stroke-width="1.8" stroke-linecap="round"><path d="M58 52L46 18M60 52V14M62 52l12-36M64 52l22-26"/></g><rect x="37" y="56" width="46" height="42" rx="13" fill="${url("g")}"/><rect x="40" y="72" width="40" height="24" rx="10" fill="${base}" opacity=".45"/>${label(46, 70, 28, 18, 2, 4.6)}${gloss(41, 60, 4, 34)}<rect x="52" y="50" width="16" height="8" rx="2" fill="${url("m")}"/>`,
      pouch: () => `${SH(30)}<path d="M34 24h52l3 70q-29 8-58 0z" fill="${url("c")}"/><rect x="34" y="24" width="52" height="8" rx="2" fill="#fff" opacity=".38"/><path d="M34 27h52" stroke="${dark}" stroke-width=".6" stroke-dasharray="1.4 1"/>${label(40, 44, 40, 34, 3, 5.6)}<path d="M38 36q4 18 -2 50M84 36q-4 18 2 50" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>${gloss(38, 34, 4, 56)}`,
      pillbottle: () => `${SH(26)}<rect x="40" y="44" width="40" height="54" rx="10" fill="${url("c")}"/>${label(42, 60, 36, 26, 2, 5.4)}${gloss(44, 48, 4.5, 46)}<rect x="37" y="26" width="46" height="20" rx="5" fill="${url("w")}"/><path d="M42 28v16M47 28v16M52 28v16M57 28v16M62 28v16M67 28v16M72 28v16M77 28v16" stroke="#b9bcc4" stroke-width=".6"/>`,
      stick: () => `${SH(22)}<rect x="44" y="40" width="32" height="58" rx="10" fill="${url("c")}"/>${label(46, 58, 28, 24, 2, 5)}${gloss(47, 44, 4, 50)}<rect x="46" y="20" width="28" height="22" rx="7" fill="${url("d")}"/>${gloss(49, 23, 3.5, 16, 1.7)}`,
      spray: () => `${SH(24)}<circle cx="86" cy="30" r="1.6" fill="${base}" opacity=".5"/><circle cx="92" cy="25" r="1.2" fill="${base}" opacity=".4"/><circle cx="90" cy="34" r="1" fill="${base}" opacity=".35"/><rect x="46" y="50" width="28" height="48" rx="9" fill="${url("c")}"/>${label(48, 64, 24, 22, 2, 4.8)}${gloss(49, 54, 4, 40)}<rect x="54" y="42" width="12" height="9" rx="2" fill="${url("m")}"/><rect x="47" y="28" width="28" height="14" rx="4" fill="${url("d")}"/><rect x="72" y="31" width="11" height="4.5" rx="2" fill="${url("d")}"/>`,
      device: () => `${SH(22)}<rect x="40" y="22" width="40" height="76" rx="15" fill="${url("w")}"/><rect x="40" y="62" width="40" height="36" rx="15" fill="${url("c")}"/><circle cx="60" cy="44" r="12" fill="${url("d")}"/><circle cx="60" cy="44" r="8" fill="${url("c")}"/><circle cx="57" cy="41" r="2.6" fill="#fff" opacity=".55"/><rect x="50" y="68" width="20" height="8" rx="4" fill="#fff" opacity=".85"/><text x="60" y="87" font-size="4.8" font-weight="800" text-anchor="middle" fill="#fff" style="font-family:inherit">${brand}</text>${gloss(44, 28, 3.6, 62)}`,
      polish: () => `${SH(22)}<rect x="42" y="58" width="36" height="40" rx="10" fill="${url("g")}"/><rect x="44" y="64" width="32" height="32" rx="8" fill="${url("c")}"/><rect x="48" y="76" width="24" height="9" rx="1.5" fill="#fff" opacity=".85"/><text x="60" y="82.4" font-size="4.2" font-weight="800" text-anchor="middle" fill="${dark}" style="font-family:inherit">${brand}</text>${gloss(46, 62, 3.4, 32)}<rect x="54" y="52" width="12" height="8" rx="2" fill="${url("d")}"/><rect x="52" y="18" width="16" height="36" rx="5" fill="${url("d")}"/>${gloss(55, 21, 3, 28, 1.5)}`,
      tool: () => `<ellipse cx="62" cy="99" rx="34" ry="4" fill="${url("sh")}"/><g transform="rotate(-35 60 62)"><rect x="20" y="52" width="80" height="20" rx="10" fill="${url("c")}"/><rect x="74" y="49" width="24" height="26" rx="7" fill="${url("m")}"/><rect x="80" y="54" width="14" height="3" rx="1.5" fill="#9fa3ab"/><rect x="80" y="60" width="14" height="3" rx="1.5" fill="#9fa3ab"/><rect x="80" y="66" width="14" height="3" rx="1.5" fill="#9fa3ab"/><rect x="28" y="56" width="40" height="3" rx="1.5" fill="#fff" opacity=".5"/><text x="46" y="66.6" font-size="5" font-weight="800" text-anchor="middle" fill="#fff" style="font-family:inherit">${brand}</text></g>`,
      dryer: () => `<ellipse cx="60" cy="100" rx="34" ry="4" fill="${url("sh")}"/><rect x="62" y="62" width="18" height="38" rx="7" fill="${url("d")}" transform="rotate(12 71 80)"/><rect x="20" y="30" width="62" height="36" rx="16" fill="${url("c")}"/><rect x="12" y="36" width="12" height="24" rx="3" fill="${url("m")}"/><path d="M14 40h8M14 44h8M14 48h8M14 52h8M14 56h8" stroke="#555a62" stroke-width=".8"/><circle cx="52" cy="48" r="5" fill="#fff" opacity=".9"/><text x="52" y="49.8" font-size="3.4" font-weight="800" text-anchor="middle" fill="${dark}" style="font-family:inherit">ON</text>${gloss(28, 34, 38, 4, 2)}`,
      bar: () => `${SH(38)}<rect x="18" y="46" width="84" height="36" rx="8" fill="${url("c")}"/><rect x="18" y="46" width="9" height="36" rx="3" fill="#fff" opacity=".3"/><rect x="93" y="46" width="9" height="36" rx="3" fill="#fff" opacity=".3"/><path d="M21 48v32M24 48v32M96 48v32M99 48v32" stroke="${dark}" stroke-width=".7" opacity=".6"/>${label(34, 54, 52, 20, 3, 6)}<path d="M30 49h60" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>`,
    };
    const body = shapes[SHAPE_OF[p.sub] || "bottle"]();
    return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs>${defs.join("")}</defs><rect width="120" height="120" fill="${url("bg")}"/><rect y="94" width="120" height="26" fill="${url("fl")}"/><path d="M0 94h120" stroke="#fff" stroke-width=".8" opacity=".7"/>${body}</svg>`;
  };

  /* ---------- 해시 라우팅 보조 ---------- */
  KB.href = (path, params) => {
    const sp = new URLSearchParams();
    Object.keys(params || {}).forEach((k) => {
      if (params[k] !== undefined && params[k] !== null && params[k] !== "") sp.set(k, params[k]);
    });
    const qs = sp.toString();
    return "#" + path + (qs ? "?" + qs : "");
  };
  KB.go = (path, params) => { location.hash = KB.href(path, params); };
  KB.parseHash = () => {
    const raw = location.hash.slice(1) || "/";
    const i = raw.indexOf("?");
    const path = i >= 0 ? raw.slice(0, i) : raw;
    const q = {};
    new URLSearchParams(i >= 0 ? raw.slice(i + 1) : "").forEach((v, k) => { q[k] = v; });
    return { seg: path.split("/").filter(Boolean), q };
  };
})();
