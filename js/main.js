(() => {
  // /en/ loads en.js with translations and sets data-root, because it sits one folder deeper.
  const T = window.TRANSLATION || {};
  const ROOT = document.documentElement.dataset.root || "";
  const t = (s) => T[s] ?? s;
  const localize = (v) => {
    if (typeof v === "string") return v.startsWith("assets/") ? ROOT + t(v) : t(v);
    if (Array.isArray(v)) return v.map(localize);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, localize(x)]));
    return v;
  };
  const P = localize(window.PORTFOLIO);
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, attrs = {}, kids = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "text" ? (n.textContent = v) : n.setAttribute(k, v);
    n.append(...[].concat(kids).filter(Boolean));
    return n;
  };
  const isVideo = (file) => /\.(mp4|webm)$/i.test(file);
  const makeVideo = (src, poster, label) => {
    const v = el("video", { src, poster: poster || "", loop: "", playsinline: "", preload: "none", "aria-label": label });
    v.muted = true;
    v.setAttribute("controlslist", "nodownload noremoteplayback");
    v.disablePictureInPicture = true;
    return v;
  };

  // Makes casual saving harder. It cannot stop someone who opens the dev tools.
  const guard = (e) => { if (e.target.closest?.("img, video, .player, .work, .wall, .shots, .lightbox")) e.preventDefault(); };
  addEventListener("contextmenu", guard);
  addEventListener("dragstart", guard);

  // Play only what is on screen.
  const inView = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !calm) target.play().catch(() => {});
    else target.pause();
  }), { threshold: 0.3 });

  /* ---------- name, fitted edge to edge ---------- */
  const name = $("[data-name]");
  [...P.name].forEach((c, i) => {
    const s = el("span", { "aria-hidden": "true", text: c });
    s.style.setProperty("--i", i);
    name.append(s);
  });
  // Measure at a known size, then scale; transforms do not affect offsetWidth.
  const fitName = () => {
    name.style.fontSize = "100px";
    const css = getComputedStyle(name);
    const room = name.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const width = name.lastChild.offsetLeft + name.lastChild.offsetWidth - name.firstChild.offsetLeft;
    name.style.fontSize = room > 0 && width > 0 ? (100 * room) / width + "px" : "";
  };
  fitName();
  document.fonts.ready.then(fitName);
  addEventListener("resize", fitName);

  /* ---------- lightbox ---------- */
  const box = $("[data-lightbox]");
  const boxMedia = $("[data-lb-media]");
  let current = 0;
  let list = P.works;
  const show = (i, from = list) => {
    list = from;
    current = (i + list.length) % list.length;
    const w = list[current];
    const media = isVideo(w.file) ? makeVideo(w.file, w.thumb, w.title) : el("img", { src: w.file, alt: w.title });
    boxMedia.replaceChildren(media);
    if (isVideo(w.file)) { media.controls = true; if (!calm) media.play().catch(() => {}); }
    $("[data-lb-title]").textContent = w.title;
    if (!box.open) box.showModal();
  };
  $("[data-lb-prev]").onclick = () => show(current - 1);
  $("[data-lb-next]").onclick = () => show(current + 1);
  $("[data-lb-close]").onclick = () => box.close();
  box.addEventListener("click", (e) => { if (e.target === box || e.target === boxMedia) box.close(); });
  box.addEventListener("close", () => boxMedia.replaceChildren());
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ---------- shorts ---------- */
  const players = [];
  const addFilm = (s, host) => {
    const video = makeVideo(s.video, s.poster, s.title);
    const btn = el("button", { type: "button", text: t("Włącz dźwięk") });
    const wrap = el("div", { class: "player" }, [video, btn]);
    const loud = (on) => {
      video.muted = !on;
      wrap.classList.toggle("is-loud", on);
      btn.textContent = t(on ? "Wycisz" : "Włącz dźwięk");
    };
    wrap.addEventListener("click", () => {
      const on = video.muted;
      players.forEach((p) => p(false));
      loud(on);
      if (on) { video.currentTime = 0; video.play().catch(() => {}); }
    });
    players.push(loud);
    inView.observe(video);
    host.append(el("article", { class: "short", id: "short-" + s.video.split("/").pop().replace(/\.\w+$/, "") }, [wrap, ...(s.note ? [el("h3", { text: s.title }), el("p", { text: s.note })] : [])]));
  };
  const reel = $("[data-shorts]");
  const narrow = matchMedia("(max-width: 760px)");
  const feature = $("[data-feature]");
  // The stacked version is a separate file, so swap it when the screen turns narrow.
  const fitFeature = () => {
    const v = $("video", feature);
    const f = P.feature;
    v.pause();
    v.poster = narrow.matches ? f.phonePoster : f.poster;
    v.src = narrow.matches ? f.phone : f.video;
    inView.unobserve(v);
    inView.observe(v);
  };
  if (P.feature) {
    addFilm(P.feature, feature);
    if (narrow.matches) fitFeature();
    narrow.addEventListener("change", fitFeature);
  }
  P.wide.forEach((s) => addFilm(s, $("[data-wide]")));
  P.shorts.forEach((s) => addFilm(s, reel));

  /* ---------- hero wall, slides with the scroll ---------- */
  const wall = $("[data-wall]");
  P.wall.forEach((id) => {
    const short = P.shorts.findIndex((s) => s.video.includes(id));
    const work = P.works.findIndex((w) => w.file.includes(id));
    const item = short >= 0 ? P.shorts[short] : P.works[work];
    const media = short >= 0
      ? makeVideo(item.video, item.poster, item.title)
      : el("img", { src: item.thumb, alt: "" });
    media.style.aspectRatio = short >= 0 ? "9 / 16" : `${item.w} / ${item.h}`;
    if (short >= 0) inView.observe(media);
    const b = el("button", { type: "button", "aria-label": t("Zobacz: ") + item.title }, media);
    b.onclick = () => (short >= 0 ? reel.children[short].scrollIntoView({ block: "center", inline: "start" }) : show(work, P.works));
    wall.append(b);
  });
  if (!calm) {
    let x = innerWidth * 0.6;
    const step = () => {
      const travel = Math.max(0, wall.scrollWidth - innerWidth);
      const target = -travel * Math.min(1, scrollY / (innerHeight * 0.95));
      x += (target - x) * 0.09;
      wall.style.transform = `translateX(${x.toFixed(1)}px)`;
      raf = Math.abs(target - x) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    let raf = requestAnimationFrame(step);
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); };
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
  }

  /* ---------- graphics ---------- */
  const gallery = $("[data-works]");
  const unroll = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.firstChild.loading = "eager"; // clipped images never count as visible for lazy loading
    e.target.classList.remove("is-rolled");
    unroll.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  P.works.forEach((w, i) => {
    const media = isVideo(w.file) ? makeVideo(w.file, w.thumb, w.title) : el("img", { src: w.thumb || w.file, alt: "", loading: "lazy" });
    if (w.w) media.style.aspectRatio = `${w.w} / ${w.h}`;
    if (isVideo(w.file)) inView.observe(media);
    const b = el("button", { class: "work", type: "button", "aria-label": t("Powiększ: ") + w.title }, media);
    b.onclick = () => show(i, P.works);
    if (!calm) { b.classList.add("is-rolled"); unroll.observe(b); }
    gallery.append(b);
  });

  /* ---------- games ---------- */
  addFilm(P.gameFilm, $("[data-game-film]"));
  P.games.forEach((g) => {
    const media = g.video
      ? makeVideo(g.video, g.image, g.title)
      : el("img", { src: g.image, alt: "", width: 960, height: 540, loading: "lazy" });
    if (g.video) inView.observe(media);
    $("[data-games]").append(el("li", { class: g.video ? "is-main" : "" }, [media, el("h3", { text: g.title }), el("p", { text: g.text })]));
  });
  P.apps.forEach((a) => {
    const text = [el("h3", { text: a.title }), el("p", { text: a.text })];
    const shots = (a.shots || []).map((s, i) => {
      const b = el("button", { type: "button", "aria-label": t("Powiększ: ") + s.title }, el("img", { src: s.file, alt: "", width: s.w, height: s.h, loading: "lazy" }));
      b.style.setProperty("--ratio", s.w / s.h);
      if (s.h > s.w) b.className = "is-phone";
      b.onclick = () => show(i, a.shots);
      return b;
    });
    $("[data-apps]").append(el("article", { class: "app showcase" }, [...text, el("div", { class: "shots" }, shots)]));
  });

  /* ---------- contact ---------- */
  const C = P.contact;
  [
    C.email && ["E-mail", "mailto:" + C.email],
    ["Instagram", C.instagram], ["TikTok", C.tiktok], ["YouTube", C.youtube], ["GitHub", C.github],
  ].filter((l) => l && l[1]).forEach(([text, href]) => $("[data-contact]").append(el("a", { class: "btn", href, text })));
  // Discord has no public profile link by user name, so the button copies the name instead.
  if (C.discord) {
    const label = "Discord: " + C.discord;
    const b = el("button", { class: "btn", type: "button", text: label });
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(C.discord); } catch { return; }
      b.textContent = t("Skopiowano nick");
      setTimeout(() => (b.textContent = label), 1600);
    };
    b.setAttribute("aria-live", "polite");
    $("[data-contact]").prepend(b);
  }
})();
