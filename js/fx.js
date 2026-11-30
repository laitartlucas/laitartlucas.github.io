/* Efeitos animados da home: Grid Beam, Vertical Cut Reveal e Scramble Text.
   Spotlight, Border Beam e Marquee são só CSS (css/fx.css); aqui ficam os que precisam de script. */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Vertical Cut Reveal: quebra o título em palavras, cada uma sobe por trás de um corte */
  const h1 = document.querySelector(".hero h1");
  if (h1 && !calm) {
    let i = 0;
    const wrap = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(part);
            const cut = document.createElement("span"), inner = document.createElement("span");
            cut.className = "cut"; inner.className = "cut__in"; inner.style.setProperty("--i", i++);
            inner.textContent = part; cut.append(inner); frag.append(cut);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n);
      });
    };
    wrap(h1); h1.classList.add("is-split");
  }

  /* Scramble Text: rótulos em fonte mono se "decodificam" ao entrar na tela */
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#*";
  const scramble = el => {
    const text = el.textContent;
    el.textContent = "";
    const sr = document.createElement("span"), vis = document.createElement("span");
    sr.className = "sr-only"; sr.textContent = text; vis.setAttribute("aria-hidden", "true");
    el.append(sr, vis);
    const total = 650, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / total, 1), done = Math.floor(p * text.length);
      vis.textContent = [...text].map((ch, k) => k < done || /[\s—,./]/.test(ch) ? ch : GLYPHS[Math.random() * GLYPHS.length | 0]).join("");
      if (p < 1) requestAnimationFrame(tick); else vis.textContent = text;
    };
    requestAnimationFrame(tick);
  };
  if (!calm) {
    const labels = document.querySelectorAll(".eyebrow, .hero__kicker, .console__title");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); scramble(e.target); } }), { threshold: 0.6 });
    labels.forEach(l => io.observe(l));
  }

  /* Animações de scroll: marca os blocos; o movimento em si está no CSS (css/fx.css) */
  if (!calm) {
    const sdt = CSS.supports("animation-timeline: view()");
    document.documentElement.classList.add(sdt ? "sdt" : "no-sdt");
    const groups = [".head", ".project", ".services", ".pillars", ".tech__col", ".marquee", ".about__visual", ".about__copy", ".cta", ".diff__copy"];
    const items = [];
    groups.forEach(sel => document.querySelectorAll(sel).forEach((el, k) => {
      if (el.closest(".hero")) return;
      const step = k % 4;
      el.classList.add("sr"); if (step) el.classList.add("sr--" + (step + 1));
      el.style.setProperty("--d", step * 90 + "ms"); items.push(el);
    }));
    const consoleEl = document.getElementById("console");
    if (consoleEl) { const t = document.createElement("div"); t.className = "tilt"; consoleEl.replaceWith(t); t.append(consoleEl); }
    if (!sdt) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
      items.forEach(el => io.observe(el));
    }
  }

  /* Grid Beam: feixes verdes correndo pelas linhas da grade do hero (canvas, pausa fora da tela) */
  const host = document.querySelector(".hero__bg");
  if (!host || calm) return;
  const cv = document.createElement("canvas");
  cv.className = "hero__beams"; host.append(cv);
  const ctx = cv.getContext("2d"), CELL = 56;
  let w = 0, h = 0, dpr = 1, beams = [], running = false, last = 0;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = host.clientWidth; h = host.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spawn = () => {
    const vertical = Math.random() < 0.5, dir = Math.random() < 0.5 ? 1 : -1;
    const lines = Math.floor((vertical ? w : h) / CELL), line = (1 + Math.floor(Math.random() * Math.max(lines - 1, 1))) * CELL;
    const span = vertical ? h : w;
    return { vertical, line, dir, pos: dir > 0 ? -160 : span + 160, span, len: 110 + Math.random() * 120, speed: 90 + Math.random() * 110, a: 0.55 + Math.random() * 0.4 };
  };
  const draw = now => {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    ctx.clearRect(0, 0, w, h);
    while (beams.length < (w < 700 ? 4 : 7)) beams.push(spawn());
    beams = beams.filter(b => {
      b.pos += b.dir * b.speed * dt;
      const tail = b.pos - b.dir * b.len;
      const [x1, y1, x2, y2] = b.vertical ? [b.line + 0.5, tail, b.line + 0.5, b.pos] : [tail, b.line + 0.5, b.pos, b.line + 0.5];
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, "rgba(0, 234, 144, 0)"); g.addColorStop(1, `rgba(0, 234, 144, ${b.a})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = `rgba(201, 255, 232, ${b.a})`; ctx.beginPath(); ctx.arc(x2, y2, 1.4, 0, Math.PI * 2); ctx.fill();
      return b.dir > 0 ? tail < b.span + 10 : tail > -10;
    });
    requestAnimationFrame(draw);
  };
  const play = on => { if (on === running) return; running = on; if (on) { last = performance.now(); requestAnimationFrame(draw); } };
  size(); addEventListener("resize", size);
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(visible && !document.hidden); }).observe(host);
  document.addEventListener("visibilitychange", () => play(visible && !document.hidden));
})();
