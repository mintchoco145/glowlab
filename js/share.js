/* GLOWLAB — 진단 결과 공유 카드 (브라우저에서 이미지로 만들어 저장·공유) */
(function () {
  "use strict";
  const KB = window.KB;
  const W = 1080, H = 1350;
  const FONT = "'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','Yu Gothic UI','Microsoft YaHei','Hiragino Sans','PingFang SC',system-ui,sans-serif";

  const hexes = (css) => (css.match(/#[0-9a-fA-F]{6}/g) || ["#ff7a59", "#ff5a7e"]);

  function wrap(ctx, text, x, y, maxW, lh, maxLines) {
    const lines = [];
    let cur = "";
    /* 영어(띄어쓰기 언어)는 단어 단위로, 한국어는 글자 단위로 줄바꿈해요. */
    const units = KB.lang !== "en" ? Array.from(String(text)) : String(text).split(/(?<= )/);
    for (const ch of units) {
      if (cur && ctx.measureText((cur + ch).trimEnd()).width > maxW) { lines.push(cur.trimEnd()); cur = ch; } else cur += ch;
    }
    if (cur) lines.push(cur.trimEnd());
    lines.slice(0, maxLines || 99).forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return Math.min(lines.length, maxLines || 99) * lh;
  }

  function pill(ctx, text, x, y) {
    ctx.font = `600 34px ${FONT}`;
    const w = ctx.measureText(text).width + 48;
    ctx.fillStyle = "rgba(255,255,255,.28)";
    ctx.beginPath(); ctx.roundRect(x, y, w, 64, 32); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.fillText(text, x + 24, y + 33);
    ctx.textBaseline = "alphabetic";
    return w + 14;
  }

  /* 카드에 들어갈 내용 */
  function content(kind) {
    const pr = KB.S.profile[kind];
    if (!pr) return null;
    if (kind === "color") {
      const R = KB.COLOR_RES[pr.season], c = hexes(R.bg);
      return { c, label: "나의 퍼스널컬러", title: KB.SEASON[pr.season], sub: R.en, desc: R.desc, tags: R.kw, swatches: R.best, swLabel: "잘 어울리는 컬러", icon: "🎨" };
    }
    if (kind === "skin") {
      const R = KB.SKIN_RES[pr.type];
      return { c: ["#3cc7ae", "#2a8fb5"], label: "나의 피부 타입", title: KB.SKIN[pr.type] + " 피부", sub: "", desc: R.desc, tags: (pr.concerns || []).map((x) => KB.CONCERN[x]), list: R.good, listLabel: "도움이 되는 성분", icon: R.icon };
    }
    const R = KB.SCALP_RES[pr.type];
    return { c: ["#7c8cff", "#4d57c9"], label: "나의 두피 타입", title: KB.SCALP[pr.type] + " 두피", sub: "", desc: R.desc, tags: ["권장 샴푸 " + R.freq], icon: R.icon };
  }

  KB.shareCard = (kind) => {
    const d = content(kind);
    if (!d) return null;
    /* 영어 모드면 카드 글자도 영어로 (한국어 모드에서는 그대로) */
    const T = (s) => (s ? KB.tr(s) : s);
    ["label", "title", "sub", "desc", "swLabel", "listLabel"].forEach((k) => { d[k] = T(d[k]); });
    ["tags", "list"].forEach((k) => { if (d[k]) d[k] = d[k].map(T); });
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, d.c[0]); g.addColorStop(1, d.c[1] || d.c[0]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // 장식 원
    ctx.fillStyle = "rgba(255,255,255,.12)";
    ctx.beginPath(); ctx.arc(W - 120, 160, 260, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(80, H - 260, 200, 0, 7); ctx.fill();

    ctx.fillStyle = "#fff"; ctx.textAlign = "left";
    ctx.font = `700 40px ${FONT}`; ctx.fillText("GLOWLAB", 80, 120);
    ctx.font = `500 40px ${FONT}`; ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillText(d.label, 80, 290);
    ctx.font = `700 40px ${FONT}`; ctx.font = `120px ${FONT}`; ctx.fillText(d.icon, W - 220, 300);
    ctx.fillStyle = "#fff";
    let tsize = 120; // 제목이 길면 글자 크기를 줄여서 카드 안에 맞춰요
    do { ctx.font = `800 ${tsize}px ${FONT}`; tsize -= 6; } while (ctx.measureText(d.title).width > W - 160 && tsize > 60);
    ctx.fillText(d.title, 80, 430);
    let y = 490;
    if (d.sub && d.sub === d.title) d.sub = "";
    if (d.sub) { ctx.font = `600 48px ${FONT}`; ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.fillText(d.sub, 80, y + 12); y += 50; }
    // 태그
    let x = 80; y += 30;
    (d.tags || []).slice(0, 4).forEach((t) => { if (x > W - 300) return; x += pill(ctx, "#" + t, x, y); });
    y += 150;
    // 설명
    ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.font = `500 44px ${FONT}`;
    y += wrap(ctx, d.desc, 80, y, W - 160, 70, 4) + 40;
    // 하단 블록
    const bx = 60, bw = W - 120, bh = 300, by = Math.min(Math.max(y, 860), H - 120 - bh);
    ctx.fillStyle = "rgba(255,255,255,.94)";
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 36); ctx.fill();
    ctx.fillStyle = "#555"; ctx.font = `700 36px ${FONT}`;
    if (d.swatches) {
      ctx.fillText(d.swLabel, bx + 44, by + 76);
      d.swatches.slice(0, 6).forEach((col, i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx + 44 + 52 + i * 150, by + 190, 52, 0, 7); ctx.fill(); });
    } else if (d.list) {
      ctx.fillText(d.listLabel, bx + 44, by + 76);
      let lx = bx + 44, ly = by + 120;
      d.list.slice(0, 4).forEach((t) => {
        ctx.font = `600 34px ${FONT}`;
        const w = ctx.measureText(t).width + 44;
        if (lx + w > bx + bw - 30) { lx = bx + 44; ly += 80; }
        ctx.fillStyle = "#e8f6f3"; ctx.beginPath(); ctx.roundRect(lx, ly, w, 62, 31); ctx.fill();
        ctx.fillStyle = "#17806b"; ctx.textBaseline = "middle"; ctx.fillText(t, lx + 22, ly + 32); ctx.textBaseline = "alphabetic";
        lx += w + 12;
      });
    } else {
      ctx.fillText(T("나에게 맞는 두피 케어"), bx + 44, by + 76);
      ctx.fillStyle = "#666"; ctx.font = `500 36px ${FONT}`;
      wrap(ctx, T("GLOWLAB에서 두피 타입에 맞는 샴푸·두피 케어를 골라 보세요."), bx + 44, by + 140, bw - 88, 56, 3);
    }
    // 푸터
    ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.font = `500 30px ${FONT}`;
    ctx.fillText(T("GLOWLAB 뷰티 진단 · 가상 프로토타입 · 참고용 결과예요"), 80, H - 70);
    return cv;
  };

  const FILE = { color: "glowlab-personal-color.png", skin: "glowlab-skin-type.png", scalp: "glowlab-scalp-type.png" };

  function toBlob(cv) { return new Promise((res) => cv.toBlob(res, "image/png")); }

  KB.saveCard = async (kind) => {
    const cv = KB.shareCard(kind);
    if (!cv) return false;
    const blob = await toBlob(cv);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = FILE[kind];
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    return true;
  };

  /* 공유: 기기가 지원하면 공유창, 아니면 저장으로 대신해요. */
  KB.sendCard = async (kind) => {
    const cv = KB.shareCard(kind);
    if (!cv) return "none";
    const blob = await toBlob(cv);
    const file = new File([blob], FILE[kind], { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: KB.tr("GLOWLAB 뷰티 진단 결과") }); return "shared"; } catch (e) { return "cancel"; }
    }
    await KB.saveCard(kind);
    return "saved";
  };

  /* 결과 화면의 미리보기 이미지 채우기 */
  KB.afterRender = () => {
    const img = document.getElementById("shareImg");
    if (!img) return;
    const cv = KB.shareCard(img.dataset.kind);
    if (cv) img.src = cv.toDataURL("image/png");
  };
})();
