(() => {
  // /en/ loads en.js with translations and sets data-root, because it sits one folder deeper.
  const T = window.TRANSLATION || {};
  const ROOT = document.documentElement.dataset.root || "";
  const t = (s) => T[s] ?? s;
  const localize = (v) => {
    if (typeof v === "string") return v.startsWith("assets/") ? ROOT + v : t(v);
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
  const guard = (e) => { if (e.target.closest?.("img, video, .player, .work, .wall, .stage, .shots, .panel, .lightbox")) e.preventDefault(); };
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
    $("[data-lb-title]").textContent = w.kind ? `${w.title}, ${w.kind}` : w.title;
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
    host.append(el("article", { class: "short", id: "short-" + s.video.split("/").pop().replace(/\.\w+$/, "") }, [wrap, el("h3", { text: s.title }), el("p", { text: s.note })]));
  };
  const reel = $("[data-shorts]");
  const narrow = matchMedia("(max-width: 760px)");
  const feature = $("[data-feature]");
  addFilm(P.feature, feature);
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
  if (narrow.matches) fitFeature();
  narrow.addEventListener("change", fitFeature);
  P.before.forEach((s) => addFilm(s, $("[data-before]")));
  P.wide.forEach((s) => addFilm(s, $("[data-wide]")));
  P.shorts.forEach((s) => addFilm(s, reel));

  /* ---------- hero wall, slides with the scroll ---------- */
  const wall = $("[data-wall]");
  const films = [...P.before, ...P.shorts];
  const filmNodes = [...$("[data-before]").children, ...reel.children];
  P.wall.forEach((id) => {
    const short = films.findIndex((s) => s.video.includes(id));
    const work = P.works.findIndex((w) => w.file.includes(id));
    const item = short >= 0 ? films[short] : P.works[work];
    const media = short >= 0
      ? makeVideo(item.video, item.poster, item.title)
      : el("img", { src: item.thumb, alt: "" });
    media.style.aspectRatio = short >= 0 ? "9 / 16" : `${item.w} / ${item.h}`;
    if (short >= 0) inView.observe(media);
    const b = el("button", { type: "button", "aria-label": t("Zobacz: ") + item.title }, media);
    b.onclick = () => (short >= 0 ? filmNodes[short].scrollIntoView({ block: "center", inline: "start" }) : show(work, P.works));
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
    const b = el("button", { class: "work", type: "button", "aria-label": t("Powiększ: ") + w.title }, [media, w.kind && el("span", { class: "work-cap" }, [el("b", { text: w.title }), el("span", { text: w.kind })])]);
    b.onclick = () => show(i, P.works);
    if (!calm) { b.classList.add("is-rolled"); unroll.observe(b); }
    gallery.append(b);
  });

  /* ---------- games ---------- */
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

  /* Board stage: plays each mode's frames once, a click steps by hand. */
  const stage = $("[data-stage]");
  const modes = $("[data-modes]");
  let mode, frame, stageTimer, stageSeen = false;
  const setFrame = (i) => {
    frame = i;
    [...stage.children].forEach((img, j) => img.classList.toggle("is-on", j === i));
  };
  const schedule = () => {
    clearTimeout(stageTimer);
    if (calm || !stageSeen || frame >= stage.children.length - 1) return;
    stageTimer = setTimeout(() => { setFrame(frame + 1); schedule(); }, 1900);
  };
  const setMode = (i) => {
    mode = P.modes[i];
    [...modes.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    $("[data-stage-text]").textContent = mode.text;
    stage.replaceChildren(...Array.from({ length: mode.frames }, (_, n) =>
      el("img", { src: `${ROOT}assets/gry/${mode.id}-${n + 1}.webp`, alt: n ? "" : t("Plansza: ") + mode.title })));
    setFrame(0);
    schedule();
  };
  P.modes.forEach((x, i) => {
    const b = el("button", { type: "button", text: x.title });
    b.onclick = () => setMode(i);
    modes.append(b);
  });
  stage.onclick = () => { setFrame((frame + 1) % stage.children.length); clearTimeout(stageTimer); };
  new IntersectionObserver(([e]) => {
    stageSeen = e.intersectionRatio >= 0.5;
    if (e.isIntersecting && !mode) setMode(0);
    else if (mode) schedule();
  }, { threshold: [0, 0.5], rootMargin: "200px 0px" }).observe(stage);

  const TIME = 12;
  const body = $("[data-quiz-body]");
  const bar = $("[data-quiz-timer]");
  let qi, score, raf, started;
  const setScore = (n) => { score = n; $("[data-quiz-score]").textContent = n + t(" pkt"); };
  const setTimer = (f) => { bar.style.transform = `scaleX(${Math.max(0, f)})`; };
  const button = (text, fn) => { const b = el("button", { class: "btn", type: "button", text }); b.onclick = fn; return b; };
  const start = () => { qi = 0; setScore(0); ask(); };

  function ask() {
    const Q = P.quiz[qi];
    const answers = el("div", { class: "quiz-answers" }, Q.a.map((text, i) => {
      const b = el("button", { type: "button", text });
      b.onclick = () => answer(i);
      return b;
    }));
    body.replaceChildren(el("p", { class: "quiz-q", text: Q.q }), answers);
    started = performance.now();
    const tick = (now) => {
      const left = TIME - (now - started) / 1000;
      setTimer(left / TIME);
      left <= 0 ? answer(-1) : (raf = requestAnimationFrame(tick));
    };
    raf = requestAnimationFrame(tick);
  }
  function answer(i) {
    cancelAnimationFrame(raf);
    const Q = P.quiz[qi];
    [...$(".quiz-answers", body).children].forEach((b, j) => {
      b.disabled = true;
      if (j === Q.ok) b.classList.add("is-right");
      else if (j === i) b.classList.add("is-wrong");
    });
    if (i === Q.ok) setScore(score + 100 + Math.round((TIME - (performance.now() - started) / 1000) * 25));
    setTimeout(() => (++qi < P.quiz.length ? ask() : end()), 1100);
  }
  function end() {
    setTimer(0);
    body.replaceChildren(
      el("span", { class: "quiz-big", text: String(score) }),
      el("p", { text: t("Podobną grę mogę zrobić z Twoimi pytaniami i w Twoich kolorach.") }),
      button(t("Jeszcze raz"), start),
    );
  }
  body.append(el("p", { class: "quiz-q", text: t("Cztery pytania, 12 sekund na każde. Szybsza odpowiedź to więcej punktów.") }), button("Start", start));

  /* ---------- contact ---------- */
  const C = P.contact;
  [
    C.email && ["E-mail", "mailto:" + C.email],
    ["Instagram", C.instagram], ["TikTok", C.tiktok], ["YouTube", C.youtube], ["GitHub", C.github],
  ].filter((l) => l && l[1]).forEach(([text, href]) => $("[data-contact]").append(el("a", { class: "btn", href, text })));
  // Discord has no public profile link by user name, so the button copies the name instead.
  if (C.discord) {
    const label = "Discord: " + C.discord;
    const b = button(label, async () => {
      try { await navigator.clipboard.writeText(C.discord); } catch { return; }
      b.textContent = t("Skopiowano nick");
      setTimeout(() => (b.textContent = label), 1600);
    });
    b.setAttribute("aria-live", "polite");
    $("[data-contact]").prepend(b);
  }
})();
