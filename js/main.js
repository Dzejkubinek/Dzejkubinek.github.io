(() => {
  const P = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, attrs = {}, children = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "style") n.style.cssText = v;
      else n.setAttribute(k, v);
    }
    for (const c of [].concat(children)) if (c) n.append(c);
    return n;
  };

  document.documentElement.classList.add("js");
  $$("[data-name]").forEach((n) => (n.textContent = P.name || n.textContent));
  $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
  $$(".stretch span").forEach((s, i) => s.style.setProperty("--i", i));

  /* ---------------- video players ---------------- */
  const ICON_MUTED = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6M17 9l6 6"/></svg>';
  const ICON_SOUND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const players = [];

  function makePlayer(short) {
    const video = el("video", {
      src: short.video, poster: short.poster || "", muted: "", loop: "", playsinline: "",
      preload: "metadata", "aria-label": short.title,
    });
    video.muted = true;
    const btn = el("button", { class: "player-btn", type: "button", "aria-label": "Włącz dźwięk", html: ICON_MUTED });
    const bar = el("span");
    const wrap = el("div", { class: "player" }, [video, btn, el("div", { class: "player-progress" }, bar)]);

    const setMuted = (m) => {
      video.muted = m;
      btn.innerHTML = m ? ICON_MUTED : ICON_SOUND;
      btn.setAttribute("aria-label", m ? "Włącz dźwięk" : "Wycisz");
    };
    const toggle = () => {
      const unmute = video.muted;
      if (unmute) players.forEach((p) => p !== api && p.setMuted(true));
      setMuted(!unmute);
      if (unmute) { video.currentTime = 0; video.play().catch(() => {}); }
    };
    wrap.addEventListener("click", toggle);
    video.addEventListener("timeupdate", () => {
      if (video.duration) bar.style.width = (video.currentTime / video.duration) * 100 + "%";
    });

    const api = { wrap, video, setMuted };
    players.push(api);
    return wrap;
  }

  // Play only what is on screen; keeps mobile data and CPU low.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting && !reduceMotion) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.35 });

  const shorts = P.shorts || [];
  const heroPhone = $("[data-hero-phone]");
  if (shorts[0] && heroPhone) heroPhone.append(makePlayer(shorts[0]));

  const reel = $("[data-shorts]");
  shorts.forEach((s) => {
    reel.append(el("article", { class: "short" }, [
      el("div", { class: "phone" }, makePlayer(s)),
      el("h3", { text: s.title }),
      el("ul", { class: "tags" }, (s.tags || []).map((t) => el("li", { text: t }))),
      s.note ? el("p", { text: s.note }) : null,
    ]));
  });
  players.forEach((p) => io.observe(p.video));

  /* ---------------- graphics ---------------- */
  const works = $("[data-works]");
  if ((P.works || []).length) {
    const isVideo = (w) => /\.(mp4|webm)$/i.test(w.file);
    const makeVideo = (w) => {
      const v = el("video", { src: w.file, poster: w.thumb || "", loop: "", playsinline: "", preload: "metadata", "aria-label": w.title });
      v.muted = true;
      return v;
    };
    const box = $("[data-lightbox]");
    const boxMedia = $("[data-lb-media]");
    let current = 0;
    const show = (i) => {
      current = (i + P.works.length) % P.works.length;
      const w = P.works[current];
      const media = isVideo(w) ? makeVideo(w) : el("img", { src: w.file, alt: w.title });
      if (isVideo(w)) media.controls = true;
      boxMedia.replaceChildren(media);
      if (isVideo(w) && !reduceMotion) media.play().catch(() => {});
      $("[data-lb-title]").textContent = w.title;
      if (!box.open) box.showModal();
    };
    $("[data-lb-prev]").addEventListener("click", () => show(current - 1));
    $("[data-lb-next]").addEventListener("click", () => show(current + 1));
    $("[data-lb-close]").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box || e.target === boxMedia) box.close(); });
    box.addEventListener("close", () => boxMedia.replaceChildren());
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    works.classList.add("works-gallery");
    P.works.forEach((w, i) => {
      const media = isVideo(w) ? makeVideo(w) : el("img", { src: w.thumb || w.file, alt: "", loading: "lazy" });
      if (w.w && w.h) media.style.aspectRatio = `${w.w} / ${w.h}`;
      if (isVideo(w)) io.observe(media);
      const b = el("button", { class: "work", type: "button", "aria-label": "Powiększ: " + w.title }, [
        media,
        el("span", { class: "work-cap" }, [el("strong", { text: w.title }), w.kind ? el("span", { text: w.kind }) : null]),
      ]);
      b.addEventListener("click", () => show(i));
      works.append(b);
    });
  } else {
    // No files yet: show what kinds of graphics are on offer instead of empty boxes.
    [
      ["Overlaye na stream", "Ramka na kamerkę, pasek z celami, tło czatu.", "72%"],
      ["Alerty i animacje", "Follow, sub, donate. Animowane i z dźwiękiem.", "48%"],
      ["Plansze i przerwy", "Start, przerwa, koniec streamu, „zaraz wracam”.", "86%"],
      ["Miniatury i napisy", "Miniatury na YouTube i style napisów do shortów.", "60%"],
    ].forEach(([t, d, w]) => works.append(el("div", { class: "work-kind" }, [
      el("div", { class: "mini", style: `--w:${w}` }),
      el("div", {}, [el("strong", { text: t }), el("br"), el("span", { text: d })]),
    ])));
  }

  /* ---------------- apps ---------------- */
  const apps = $("[data-apps]");
  (P.apps || []).forEach((a) => apps.append(el("article", { class: "app" }, [
    a.image ? el("img", { src: a.image, alt: "Plansza z gry " + a.title, loading: "lazy" }) : null,
    el("span", { class: "kind", text: a.kind }),
    el("h3", { text: a.title }),
    el("p", { text: a.text }),
    a.points ? el("ul", { class: "tags" }, a.points.map((t) => el("li", { text: t }))) : null,
  ])));

  /* ---------------- mini game show ---------------- */
  const QUESTIONS = [
    { q: "Ile sekund ma widz, zanim zdecyduje, czy przewinąć shorta?", a: ["Około 2", "Około 10", "Około 30", "Cała minuta"], ok: 0 },
    { q: "Jaki format ma pionowy short?", a: ["16:9", "4:3", "9:16", "1:1"], ok: 2 },
    { q: "Ile osób może grać w teleturniej w przeglądarce?", a: ["Tylko 2", "Do 4", "Do 8", "Tyle, ile ma telefonów"], ok: 3 },
    { q: "Co najczęściej sprawia, że ludzie oglądają short bez dźwięku do końca?", a: ["Długie intro", "Czytelne napisy", "Logo na start", "Ciemny ekran"], ok: 1 },
  ];
  const TIME = 12;
  const quizBody = $("[data-quiz-body]");
  const quizScore = $("[data-quiz-score]");
  const timerBar = $("[data-quiz-timer]");
  let qi = 0, score = 0, timer = null, started = 0;

  function setTimer(frac) { timerBar.style.transform = `scaleX(${Math.max(0, frac)})`; }

  function quizIntro() {
    qi = 0; score = 0; quizScore.textContent = "0 pkt"; setTimer(1);
    quizBody.replaceChildren(
      el("p", { class: "quiz-q", text: "Zagraj w 4 pytania na czas." }),
      el("p", { class: "quiz-step", text: "Im szybciej odpowiesz, tym więcej punktów. Tak wygląda gra, którą mogę zrobić na Twoją imprezę albo stream." }),
      el("div", {}, el("button", { class: "btn", type: "button", "data-start": "", text: "Zacznij grę" })),
    );
    $("[data-start]", quizBody).addEventListener("click", quizQuestion);
  }

  function quizQuestion() {
    const Q = QUESTIONS[qi];
    const answers = el("div", { class: "quiz-answers" }, Q.a.map((t, i) =>
      el("button", { type: "button", "data-i": i, text: t })));
    quizBody.replaceChildren(
      el("span", { class: "quiz-step", text: `Pytanie ${qi + 1} z ${QUESTIONS.length}` }),
      el("p", { class: "quiz-q", text: Q.q }),
      answers,
    );
    answers.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) answer(+b.dataset.i);
    });
    $("button", answers).focus({ preventScroll: true });
    started = performance.now();
    cancelAnimationFrame(timer);
    const tick = (now) => {
      const left = TIME - (now - started) / 1000;
      setTimer(left / TIME);
      if (left <= 0) answer(-1);
      else timer = requestAnimationFrame(tick);
    };
    timer = requestAnimationFrame(tick);
  }

  function answer(i) {
    cancelAnimationFrame(timer);
    const Q = QUESTIONS[qi];
    const btns = $$(".quiz-answers button", quizBody);
    btns.forEach((b, j) => {
      b.disabled = true;
      if (j === Q.ok) b.classList.add("is-right");
      else if (j === i) b.classList.add("is-wrong");
    });
    if (i === Q.ok) {
      const left = Math.max(0, TIME - (performance.now() - started) / 1000);
      score += 100 + Math.round(left * 25);
      quizScore.textContent = score + " pkt";
    }
    setTimeout(() => (++qi < QUESTIONS.length ? quizQuestion() : quizEnd()), 1100);
  }

  function quizEnd() {
    setTimer(0);
    quizBody.replaceChildren(el("div", { class: "quiz-end" }, [
      el("span", { class: "quiz-step", text: "Twój wynik" }),
      el("span", { class: "big", text: String(score) }),
      el("p", { text: "Taką grę, z Twoimi pytaniami, logo i tablicą wyników, mogę przygotować na Twój event." }),
      el("div", { class: "hero-cta", style: "margin-top:4px" }, [
        el("a", { class: "btn", href: "#kontakt", text: "Chcę taką grę" }),
        el("button", { class: "btn btn-ghost", type: "button", "data-again": "", text: "Zagraj jeszcze raz" }),
      ]),
    ]));
    $("[data-again]", quizBody).addEventListener("click", quizQuestion0);
  }
  function quizQuestion0() { qi = 0; score = 0; quizScore.textContent = "0 pkt"; quizQuestion(); }
  quizIntro();

  /* ---------------- contact ---------------- */
  const C = P.contact || {};
  const contact = $("[data-contact]");
  const links = [
    C.email && { label: "Napisz e-mail", href: `mailto:${C.email}?subject=${encodeURIComponent("Zlecenie z portfolio")}`, main: true },
    C.discord && { label: "Discord", href: C.discord },
    C.instagram && { label: "Instagram", href: C.instagram },
    C.tiktok && { label: "TikTok", href: C.tiktok },
    C.youtube && { label: "YouTube", href: C.youtube },
    C.github && { label: "GitHub", href: C.github },
  ].filter(Boolean);
  links.forEach((l, i) => contact.append(el("a", {
    class: "btn" + (l.main || (i === 0 && !C.email) ? "" : " btn-ghost"),
    href: l.href,
    ...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {}),
    text: l.label,
  })));

  /* ---------------- timeline nav ---------------- */
  const sections = $$("[data-clip]");
  const track = $("[data-track]");
  const playhead = $("[data-playhead]");
  const tc = $("[data-tc]");
  const colors = { Start: "var(--text)", Kontakt: "var(--pink)" };
  const clips = sections.map((s) => {
    const a = el("a", { class: "clip", href: "#" + s.id, text: s.dataset.clip });
    a.style.setProperty("--c", colors[s.dataset.clip] || getComputedStyle(s).getPropertyValue("--c") || "var(--v1)");
    track.insertBefore(a, playhead);
    return a;
  });

  // Clip widths follow real section heights, like clips on an editing timeline.
  function layoutClips() {
    sections.forEach((s, i) => clips[i].style.setProperty("--len", Math.max(1, s.offsetHeight)));
  }

  const FPS = 30, PAGE_SECONDS = 90; // whole page = 90 s "edit"
  const pad = (n) => String(n).padStart(2, "0");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    playhead.style.setProperty("--x", p * track.clientWidth + "px");
    const f = Math.round(p * PAGE_SECONDS * FPS);
    tc.textContent = `00:${pad(Math.floor(f / FPS / 60))}:${pad(Math.floor(f / FPS) % 60)}:${pad(f % FPS)}`;
    const mid = scrollY + innerHeight * 0.4;
    let active = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= mid) active = i; });
    clips.forEach((c, i) => c.classList.toggle("is-active", i === active));
  }

  layoutClips(); onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { layoutClips(); onScroll(); });
  // Section heights change when fonts and images arrive.
  new ResizeObserver(() => { layoutClips(); onScroll(); }).observe(document.body);
})();
