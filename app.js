// OTTAVIA: the turning board (DOM + CSS transforms, one rAF loop), menu, booking form.
(function () {
  const I = window.I18N, B = window.BOARD;
  const $ = (id) => document.getElementById(id);
  const html = document.documentElement;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CREAM = "#F1E9DC", INK = "#2A1A10", IVORY = "#FBF5EC";
  let dishes = window.DISHES.map((d) => ({ ...d }));

  // ---------- colour helpers ----------
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const A = hex(a), Bc = hex(b); return toHex(A.map((v, i) => v + (Bc[i] - v) * t)); };
  const darker = (h, k) => toHex(hex(h).map((v) => v * (1 - k)));
  const lum = (h) => { const c = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  // text colour per dish: ivory where it passes AA, otherwise ink
  const textOn = (bg) => (contrast(IVORY, bg) >= 4.5 ? IVORY : INK);

  // ---------- language ----------
  const sels = [$("langSel"), $("langSel2")];
  sels.forEach((s) => { s.value = I.lang; s.onchange = () => I.set(s.value); });
  function applyLang() {
    sels.forEach((s) => (s.value = I.lang));
    document.title = I.t("title");
    document.querySelector('meta[name="description"]').setAttribute("content", I.t("desc"));
    $("consentTxt").innerHTML = esc(I.t("fConsent")).replace("{privacy}", `<a href="privacy.html">${esc(I.t("privacyLink"))}</a>`);
    renderMenu(); renderHolds(); fillSelects(); panelFor(curIdx, true); syncMotionBtn(); if (vw) layout();
  }
  document.addEventListener("langchange", applyLang);

  // ---------- header ----------
  const hdr = $("hdr"), wm = hdr.querySelector(".wm");
  const burger = $("burger"), mw = $("menuwrap");
  function setMenu(open) {
    mw.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", I.t(open ? "closeMenu" : "openMenu"));
  }
  burger.onclick = () => setMenu(!mw.classList.contains("open"));
  mw.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mw.classList.contains("open")) { setMenu(false); burger.focus(); } });

  // ---------- motion control ----------
  const mbtn = $("motionBtn");
  function syncMotionBtn() {
    const off = html.dataset.motion === "off";
    mbtn.setAttribute("aria-pressed", off);
    const k = off ? "motionOn" : "motionOff";
    mbtn.setAttribute("aria-label", I.t(k)); mbtn.title = I.t(k);
  }
  mbtn.onclick = () => {
    html.dataset.motion = html.dataset.motion === "off" ? "on" : "off";
    try { localStorage.setItem("ottaviaMotion", html.dataset.motion); } catch (e) {}
    syncMotionBtn(); layout(); dirty = true;
  };
  const motionOn = () => html.dataset.motion !== "off";

  // ---------- the film ----------
  const film = document.querySelector(".film"), stage = $("stage");
  const board = $("board"), img = $("boardImg"), shadow = $("shadow");
  const intro = $("intro"), hint = $("hint"), panel = $("panel"), counter = $("counter");
  const giant = $("giant");
  const U = 7.6;                        // scroll units: holds 0..6 at rest, then the exit
  let vw = 0, vh = 0, phone = false, D1 = 0, S1 = 0, gm = 0, gBase = 0, Ds = 0, yHold = 0;
  let pTarget = 0, p = 0, dirty = true, idle = 0, lastT = 0, curIdx = -1;
  const ANG = ["pomodoro", "pesto", "cacio", "beet", "pumpkin", "carbonara"].map((k) => B.angle[k]);
  // unwrapped rotation per hold: hold 1 = -332.3 (+360) = 27.7, then always counter-clockwise
  const ROT = [0];
  { let prev = ANG[0]; let un = ANG[0]; ROT.push(360 - un);
    for (let i = 1; i < 6; i++) { let a = ANG[i]; while (a < prev) a += 360; un = a; prev = a; ROT.push(360 - un); } }
  const ss = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const holdColor = (i) => (i === 0 ? CREAM : dishes[i - 1].color);

  // giant words: one per dish, always Italian, fitted to 92vw on one line
  function buildWords() {
    giant.innerHTML = dishes.map((d, i) => `<span class="gw" data-i="${i + 1}" lang="it">${esc(d.word)}</span>`).join("");
  }
  // cap = max word height in px (the line box is 0.8 em)
  function fitWords(cap) {
    const target = vw * 0.92;
    let maxH = 0;
    giant.querySelectorAll(".gw").forEach((el) => {
      el.style.fontSize = "100px"; el.style.width = "auto";
      const w = el.scrollWidth || 1;
      let fs = Math.min(100 * target / w, cap / 0.8);
      el.style.fontSize = fs.toFixed(2) + "px"; el.style.width = "100%";
      el.style.setProperty("--gc", darker(dishes[+el.dataset.i - 1].color, 0.12));
      maxH = Math.max(maxH, fs * 0.8);
    });
    gm = Math.ceil(maxH + 4);
    giant.style.height = gm + "px";
    dirty = true;
  }

  // Holds, top to bottom: header, dish panel, giant word (starts 24px+ under the panel),
  // board (its arc covers the lower half of the word), top bowl fully in view.
  function layout() {
    vw = document.documentElement.clientWidth; vh = window.innerHeight;
    phone = vw <= 760;
    let gTop;
    if (phone) {
      D1 = 2.30 * vw; yHold = 1.12 * vh;
      fitWords(vh * 0.16);
      gBase = yHold - B.clip * D1 / (2 * B.r) + 0.035 * vh;   // word bottom just under the wood edge
      gTop = gBase - gm;
    } else {
      const top0 = hdr.offsetHeight + 16;
      const ph = layoutPanelDesktop(top0);
      gTop = top0 + ph + 24;
      fitWords(Math.min(0.22 * vh, 0.17 * vw));
      const woodTop = gTop + 0.5 * gm;                          // arc covers the lower half of the tallest word
      const rimMax = (vh - 16 - woodTop) / 0.61;                 // top bowl ends 0.61 R below the wood edge
      const rimg = Math.min(Math.max(1.75 * vh, 1.05 * vw) / 2, rimMax);
      D1 = 2 * rimg; yHold = woodTop + rimg * (B.clip / B.r);
    }
    S1 = D1 / (2 * B.r);
    board.style.width = board.style.height = S1 + "px";
    board.style.transformOrigin = `${B.cx * S1}px ${B.cy * S1}px`;
    Ds = 2 * B.clip * S1;
    shadow.style.width = shadow.style.height = Ds + "px";
    if (phone) gTop = layoutPanelPhone(gTop);
    giant.style.top = gTop + "px";
    dirty = true;
  }

  function readScroll() {
    if (!motionOn()) { pTarget = 0; return; }
    const r = film.getBoundingClientRect();
    const span = film.offsetHeight - vh;
    pTarget = Math.max(0, Math.min(1, -r.top / span));
  }

  function frame(t) {
    requestAnimationFrame(frame);
    const dt = lastT ? Math.min(64, t - lastT) : 16; lastT = t;
    readScroll();
    const d = pTarget - p;
    if (Math.abs(d) > 0.00002) { p += d * Math.min(1, dt / 16 * 0.2); dirty = true; } else if (p !== pTarget) { p = pTarget; dirty = true; }
    // idle turn: one turn per 90 s, only at the very top, only with motion on
    if (motionOn() && p < 0.0005 && board.classList.contains("ready")) { idle = (idle + dt * 360 / 90000) % 360; dirty = true; }
    if (dirty) { dirty = false; render(); }
    menuColor();
  }

  function render() {
    const u = p * U;
    // eased step progress: e01 for 0 -> 1, then 1..6
    const step = (k) => ss((u - (k + 0.6)) / 0.8);   // step k -> k+1 (short holds: most of the scroll is motion)
    const e01 = step(0);
    // rotation
    let rot;
    const idleN = idle;                              // 0..360 clockwise
    let k360 = 0; while (ROT[1] + 360 * k360 < idleN - 1e-6 - 180) k360++;
    const off = 360 * k360;
    if (u < 1.3) rot = idleN + (ROT[1] + off - idleN) * e01;
    else {
      rot = ROT[1] + off;
      for (let k = 1; k < 6; k++) rot += (ROT[k + 1] - ROT[k]) * step(k);
    }
    // scale and centre
    const D0 = phone ? 0.82 * vw : Math.min(0.78 * vh, 0.62 * vw);
    const y0 = phone ? 0.56 * vh : 0.52 * vh;
    const y1 = yHold;
    const ex = ss((u - 6.9) / 0.7);                  // exit
    const s = (D0 + (D1 - D0) * e01) / D1;
    const X = vw / 2;
    const Y = y0 + (y1 - y0) * e01 + ex * (D1 / 2 + 0.2 * vh);
    board.style.transform = `translate3d(${(X - B.cx * S1).toFixed(2)}px, ${(Y - B.cy * S1).toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${s.toFixed(5)})`;
    shadow.style.transform = `translate3d(${(X - Ds / 2).toFixed(2)}px, ${(Y - Ds / 2).toFixed(2)}px, 0) scale(${s.toFixed(5)})`;
    // colours
    let bg;
    if (u < 1.3) bg = mix(holdColor(0), holdColor(1), e01);
    else {
      let k = Math.min(5, Math.max(1, Math.floor(u - 0.7)));
      bg = mix(holdColor(k), holdColor(k + 1), step(k));
    }
    const idx = Math.max(0, Math.min(6, Math.floor(u)));
    const fg = idx === 0 ? INK : textOn(holdColor(idx));
    stage.style.setProperty("--bg", bg);
    film.style.setProperty("--bg", bg);
    stage.style.color = fg;
    // header follows the hold while the film is on screen
    const r = film.getBoundingClientRect();
    const inFilm = motionOn() && r.bottom > 80;
    hdr.classList.toggle("solid", !inFilm);
    hdr.style.setProperty("--fg", inFilm ? fg : INK);
    html.style.setProperty("--fg", inFilm ? fg : INK);
    wm.classList.toggle("away", inFilm && u < 0.9 && !phone);
    // intro + hint
    const io = 1 - ss((u - 0.6) / 0.4);
    intro.style.opacity = io.toFixed(3);
    intro.style.transform = (phone ? "" : "translateY(-50%) ") + `translateY(${(-24 * (1 - io)).toFixed(1)}px)`;
    hint.style.opacity = (1 - ss((u - 0.45) / 0.35)).toFixed(3);
    // panel
    const m = Math.round(u);
    let po = idx === 0 ? 0 : m >= 7 ? 1 : ss((Math.abs(u - m) - 0.05) / 0.22);
    po *= 1 - ss((u - 6.9) / 0.3);
    panelFor(idx);
    panel.style.opacity = po.toFixed(3);
    panel.style.transform = `translateY(${(8 * (1 - po)).toFixed(1)}px)`;
    panel.style.visibility = po < 0.02 ? "hidden" : "visible";
    counter.style.opacity = idx === 0 ? 0 : (1 - ss((u - 6.9) / 0.3)).toFixed(3);
    // giant words: old slides up and out as the new one slides in, same distance = mask height
    const words = giant.children;
    for (let i = 0; i < words.length; i++) {
      const w = i + 1;                                // hold of this word
      let y;                                          // 0 = in place, -1 = above (gone), +1 = below (waiting)
      const eIn = step(w - 1);                        // step (w-1) -> w
      const eOut = w < 6 ? step(w) : ss((u - 6.9) / 0.5);
      y = eOut > 0 ? -eOut : 1 - eIn;
      words[i].style.transform = `translate3d(0, ${(y * gm).toFixed(2)}px, 0)`;
      words[i].style.visibility = Math.abs(y) >= 0.999 ? "hidden" : "visible";
    }
  }

  function fillPanel(d) {
    $("pName").textContent = d.name[I.lang] || d.name.en;
    $("pLine").textContent = d.line[I.lang] || d.line.en;
    $("pPrice").textContent = I.price(d.price);
    $("pIng").dataset.slug = d.slug;
  }
  function panelFor(idx, force) {
    if (idx === curIdx && !force) return;
    curIdx = idx;
    if (idx < 1) return;
    fillPanel(dishes[idx - 1]);
    $("counterTxt").textContent = `${idx}/6`;
    $("counterSr").textContent = I.t("counter", { i: idx });
  }
  // tallest panel over all six dishes, so the layout never jumps between holds
  function maxPanelH() {
    let h = 0;
    dishes.forEach((d) => { fillPanel(d); h = Math.max(h, panel.offsetHeight); });
    if (curIdx >= 1) fillPanel(dishes[curIdx - 1]);
    return h;
  }
  function layoutPanelDesktop(top0) {
    const w = Math.round(Math.min(400, Math.max(300, 0.29 * vw)));
    panel.style.width = w + "px";
    const h = maxPanelH();
    panel.style.setProperty("--pt", top0 + "px");
    counter.style.setProperty("--pt", top0 + "px");
    return h;
  }
  // phone: the panel ends 26px above the giant word; if it cannot, the word moves down instead
  function layoutPanelPhone(gTop) {
    const h = maxPanelH();
    const pt = Math.max(vh * 0.11 + 30, gTop - 26 - h);
    panel.style.setProperty("--pt", pt + "px");
    return Math.max(gTop, pt + h + 26);
  }

  // ---------- dish dialog: ingredients and allergens ----------
  const dlg = $("dishDlg");
  let opener = null;
  function openDish(slug, from) {
    const d = dishes.find((x) => x.slug === slug); if (!d) return;
    opener = from || document.activeElement;
    const img = $("dlgImg");
    img.srcset = `img/${d.img}-h.webp 1920w, img/${d.img}.webp 3840w`; img.sizes = "(max-width: 760px) 100vw, 720px"; img.src = `img/${d.img}-h.webp`;
    dlg.style.setProperty("--c", d.color);
    $("dlgName").textContent = d.name[I.lang] || d.name.en;
    $("dlgIt").textContent = d.italian;
    $("dlgIng").textContent = d.ingredients[I.lang] || d.ingredients.en;
    const al = d.allergens || [];
    $("dlgAlg").innerHTML = al.length ? al.map((k) => `<li>${esc(I.t("al_" + k))}</li>`).join("") : `<li>${esc(I.t("al_none"))}</li>`;
    $("dlgPrice").textContent = I.price(d.price);
    $("dlgVeg").textContent = d.vegetarian ? I.t("veg") : "";
    $("dlgVeg").hidden = !d.vegetarian;
    html.classList.add("dlg-open");
    dlg.showModal();
    $("dlgClose").focus();
  }
  dlg.addEventListener("close", () => { html.classList.remove("dlg-open"); if (opener && opener.focus) opener.focus(); });
  $("dlgClose").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });   // backdrop
  dlg.addEventListener("keydown", (e) => {                                          // focus trap
    if (e.key !== "Tab") return;
    const f = [...dlg.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((x) => !x.hidden && x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("click", (e) => { const b = e.target.closest(".ing-btn"); if (b) openDish(b.dataset.slug, b); });

  // menu section rises in carbonara, then turns cream
  const menuHead = $("menuHead");
  function menuColor() {
    if (!motionOn()) { menuHead.style.setProperty("--mh", CREAM); return; }
    const r = menuHead.getBoundingClientRect();
    if (r.top > vh || r.bottom < 0) return;
    const t = ss((vh - r.top) / (vh * 0.7));
    menuHead.style.setProperty("--mh", mix(dishes[5].color, CREAM, t));
  }

  // ---------- loader: board image with real progress ----------
  function boardUrl() {
    const need = (phone ? 2.30 * vw / (2 * B.r) : Math.max(1.75 * vh, 1.05 * vw) / (2 * B.r)) * (window.devicePixelRatio || 1);
    return need > 1700 ? "img/r1.webp" : "img/r1-1600.webp";
  }
  async function loadBoard() {
    const url = boardUrl();
    const num = $("ldNum"), bar = $("ldBar");
    const show = (f) => { const v = Math.round(f * 100); num.textContent = v; bar.style.width = v + "%"; };
    try {
      const res = await fetch(url);
      const len = +res.headers.get("content-length") || 0;
      if (res.body && len) {
        const rd = res.body.getReader(); let got = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; got += value.length; show(Math.min(0.99, got / len)); }
      }
    } catch (e) {}
    show(1);
    img.removeAttribute("srcset"); img.src = url;
    try { await img.decode(); } catch (e) {}
    board.classList.add("ready");
    $("loader").classList.add("done");
    dirty = true;
    vidSync();
  }

  // ---------- the living loop: steam and light on the board at every hold, never a frozen still ----------
  const vid = $("boardVid");
  let filmSeen = true;
  function vidSync() {
    const on = motionOn() && filmSeen;
    if (on) {
      const u = `img/r1-loop-${phone ? "m" : "d"}.mp4?v=2`;
      if (vid.dataset.src !== u) { vid.dataset.src = u; vid.preload = "auto"; vid.src = u; vid.load(); }   // fetched alongside the board photo
      if (!board.classList.contains("ready")) return;
      if (vid.readyState < 3) { if (!vid.dataset.wait) { vid.dataset.wait = 1; vid.addEventListener("canplay", () => { delete vid.dataset.wait; vidSync(); }, { once: true }); } return; } // play once it can run: no stall
      if (vid.paused) { const pr = vid.play(); pr && pr.catch(() => {}); }
    } else if (!vid.paused) vid.pause();
    if (!motionOn()) vid.classList.remove("on");
  }
  vid.addEventListener("playing", () => { if (motionOn()) vid.classList.add("on"); });
  new IntersectionObserver((es) => { filmSeen = es[0].isIntersecting; vidSync(); }).observe(film);
  mbtn.addEventListener("click", vidSync);
  window.addEventListener("resize", () => setTimeout(vidSync, 50));

  // ---------- still sequence (motion off) ----------
  function renderHolds() {
    $("holds").innerHTML = dishes.map((d, i) => {
      const t = textOn(d.color);
      return `<li class="hold" style="--c:${d.color};--t:${t}">
        <img src="img/${d.img}-h.webp" srcset="img/${d.img}-h.webp 1920w, img/${d.img}.webp 3840w" sizes="(max-width: 760px) 100vw, 50vw" width="3840" height="2160" alt="" loading="lazy" decoding="async" />
        <div class="hold-text">
          <h2>${esc(d.name[I.lang] || d.name.en)}</h2>
          <p>${esc(d.line[I.lang] || d.line.en)}</p>
          <p class="p-meta"><bdi class="p-price">${esc(I.price(d.price))}</bdi><a class="p-link" href="#book">${esc(I.t("book"))}</a><button type="button" class="ing-btn" data-slug="${esc(d.slug)}">${esc(I.t("allergensBtn"))}</button></p>
        </div></li>`;
    }).join("");
  }

  // ---------- menu ----------
  function renderMenu() {
    const list = dishes.filter((d) => d.available !== false).sort((a, b) => a.sort - b.sort);
    $("rows").innerHTML = list.map((d, i) => {
      const t = textOn(d.color);
      return `<li class="row${i % 2 ? " alt" : ""}" style="--c:${esc(d.color)};--t:${t}">
        <div class="img-wrap"><img src="img/${d.img}-h.webp" srcset="img/${d.img}-h.webp 1920w, img/${d.img}.webp 3840w" sizes="100vw" width="3840" height="2160" alt="" loading="lazy" decoding="async" /></div>
        <div class="row-text">
          <h3>${esc(d.name[I.lang] || d.name.en)}</h3>
          <p class="it"><span lang="it" dir="ltr">${esc(d.italian)}</span></p>
          <p class="ing">${esc(d.ingredients[I.lang] || d.ingredients.en)}</p>
          <p class="meta"><bdi class="price">${esc(I.price(d.price))}</bdi>${d.vegetarian ? `<span class="veg">${esc(I.t("veg"))}</span>` : ""}</p>
          <p class="more"><button type="button" class="ing-btn" data-slug="${esc(d.slug)}">${esc(I.t("allergensBtn"))}</button></p>
        </div></li>`;
    }).join("");
  }

  // ---------- data: Supabase ottavia.dishes, data.js fallback ----------
  async function loadDishes() {
    try {
      const r = await fetch(`${DB.url}/rest/v1/dishes?select=*&order=sort`, { headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, "Accept-Profile": DB.schema } });
      if (!r.ok) return;
      const rows = await r.json();
      if (!Array.isArray(rows) || !rows.length) return;
      dishes = dishes.map((d) => {
        const x = rows.find((y) => y.slug === d.slug);
        if (!x) return d;
        return { ...d, name: { ...d.name, ...(x.name || {}) }, line: { ...d.line, ...(x.line || {}) }, ingredients: { ...d.ingredients, ...(x.ingredients || {}) },
          italian: x.italian || d.italian, price: x.price ?? d.price, color: /^#[0-9a-f]{6}$/i.test(x.color || "") ? x.color : d.color,
          vegetarian: x.vegetarian ?? d.vegetarian, allergens: Array.isArray(x.allergens) ? x.allergens : d.allergens, available: x.available ?? d.available, sort: x.sort ?? d.sort };
      });
      renderMenu(); renderHolds(); fitWords(); panelFor(curIdx, true); dirty = true;
    } catch (e) {}
  }

  // ---------- booking form ----------
  function fillSelects() {
    const tv = $("fTime").value, pv = $("fParty").value;
    let o = "";
    for (let m = 12 * 60; m <= 22 * 60 + 30; m += 30) { const s = `${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; o += `<option value="${s}">${s}</option>`; }
    $("fTime").innerHTML = o; $("fTime").value = tv || "19:30";
    let q = "";
    for (let n = 1; n <= 8; n++) q += `<option value="${n}">${esc(n === 1 ? I.t("person") : I.t("people", { n }))}</option>`;
    $("fParty").innerHTML = q; $("fParty").value = pv || "2";
    const d = new Date(); const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    $("fDate").min = iso(d);
    const mx = new Date(d); mx.setDate(mx.getDate() + 90); $("fDate").max = iso(mx);
  }
  const form = $("form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    $("fErr").textContent = "";
    let bad = null;
    ["fName", "fEmail", "fDate", "fTime", "fParty", "fConsent"].forEach((id) => {
      const el = $(id); const ok = el.checkValidity();
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !bad) bad = el;
    });
    if (bad) { bad.focus(); bad.reportValidity && bad.reportValidity(); return; }
    const rec = {
      name: $("fName").value.trim(), email: $("fEmail").value.trim(), date: $("fDate").value, time: $("fTime").value,
      party: +$("fParty").value, note: $("fNote").value.trim(), consent: true, lang: I.lang,
    };
    const btn = $("fSend"); btn.disabled = true; btn.textContent = I.t("fSending");
    try {
      const r = await fetch(`${DB.url}/rest/v1/reservations`, {
        method: "POST",
        headers: { apikey: DB.key, Authorization: `Bearer ${DB.key}`, "Content-Type": "application/json", "Content-Profile": DB.schema, Prefer: "return=minimal" },
        body: JSON.stringify(rec),
      });
      if (!r.ok) throw new Error(r.status);
      const dt = new Date(rec.date + "T00:00:00");
      const ds = dt.toLocaleDateString(I.lang === "ar" ? "ar-EG-u-nu-latn" : I.lang === "he" ? "he-IL" : I.lang === "ru" ? "ru-RU" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
      $("okTitle").textContent = I.t("okTitle", { name: rec.name.split(" ")[0] });
      $("okText").textContent = I.t("okText", { n: rec.party === 1 ? I.t("person") : I.t("people", { n: rec.party }), date: ds, time: rec.time, email: rec.email });
      form.hidden = true; $("ok").hidden = false; $("ok").focus();
    } catch (err) {
      $("fErr").textContent = I.t("fErr");
    } finally { btn.disabled = false; btn.textContent = I.t("fSend"); }
  });
  $("okAgain").onclick = () => { form.reset(); fillSelects(); $("ok").hidden = true; form.hidden = false; $("fName").focus(); };

  // ---------- start ----------
  buildWords();
  I.apply();
  layout();
  applyLang();
  addEventListener("resize", () => { layout(); });
  if (document.fonts) document.fonts.ready.then(() => { fitWords(); layout(); });
  requestAnimationFrame(frame);
  loadBoard();
  loadDishes();
})();
