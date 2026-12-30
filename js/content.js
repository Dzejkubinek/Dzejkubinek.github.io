// Edit this file to change what the site shows. Save, commit, push.

window.PORTFOLIO = {
  name: "Dzejkubinek",

  // Leave a value empty ("") to hide that button. Use full links (https://...).
  contact: {
    email: "",
    discord: "dzejkubinek", // user name; the button copies it
    instagram: "https://www.instagram.com/dzejkubinek/",
    tiktok: "",
    youtube: "",
    github: "https://github.com/Dzejkubinek",
  },

  // The strip under the name. Each entry is part of a file name from shorts or works.
  wall: ["a_day_in_circles", "bold-move", "again", "grande", "back_to_earth", "silence", "11000_metres", "clarity-lens", "level_four", "coffee", "run"],

  // The big before/after film on top, waiting for the owner's own footage. null hides it.
  // { title, video, poster, phone, phonePoster, note }; phone is a stacked version for narrow screens.
  feature: null,

  // note tells a client what they can order, not what the film shows.

  // Horizontal 16:9 films. The first one is shown bigger.
  wide: [
    { title: "Higher", video: "assets/video/higher.mp4", poster: "assets/img/higher.jpg",
      note: "Intro, reklama albo zapowiedź w 3D. Nie musisz nic nagrywać, wystarczy pomysł." },
    { title: "A frame, taken apart", video: "assets/video/a_frame_taken_apart.mp4", poster: "assets/img/a_frame_taken_apart.jpg",
      note: "Tyle da się zrobić z jednego zwykłego ujęcia: cięcie, kolor, animacja i dźwięk." },
    { title: "While you watch", video: "assets/video/while_you_watch.mp4", poster: "assets/img/while_you_watch.jpg",
      note: "Masz liczby, wyniki albo raport? Zamienię je w film, który łatwo zrozumieć." },
  ],

  // Vertical 9:16 videos.
  shorts: [
    { title: "A day, in circles", video: "assets/video/a_day_in_circles.mp4", poster: "assets/img/a_day_in_circles.jpg",
      note: "Animowany spot dla marki, produktu albo wydarzenia, od pomysłu do gotowego pliku." },
    { title: "Again", video: "assets/video/again.mp4", poster: "assets/img/again.jpg",
      note: "Mocny, szybki klip dla trenera, klubu albo marki sportowej." },
    { title: "Back to Earth", video: "assets/video/back_to_earth.mp4", poster: "assets/img/back_to_earth.jpg",
      note: "Masz długi wywiad? Wybiorę najlepszy fragment i pokażę na ekranie to, o czym mowa." },
    { title: "Your old costume", video: "assets/video/aesthetic_01_old_costume.mp4", poster: "assets/img/aesthetic_01_old_costume.jpg",
      note: "Mówisz do kamery? Dodam napisy i grafiki, żeby na ekranie ciągle coś się działo." },
    { title: "It's the phone", video: "assets/video/aesthetic_06_its_the_phone.mp4", poster: "assets/img/aesthetic_06_its_the_phone.jpg",
      note: "Z odcinka podcastu zrobię shorty w kolorach Twojej marki." },
    { title: "Level four", video: "assets/video/aesthetic_05_level_four.mp4", poster: "assets/img/aesthetic_05_level_four.jpg",
      note: "Uczysz albo doradzasz? Trudny temat rozrysuję prostymi animacjami." },
    { title: "11 000 metrów w dół", video: "assets/video/stock_01_11000_metres_down.mp4", poster: "assets/img/stock_01_11000_metres_down.jpg",
      note: "Nie masz własnych nagrań? Zrobię cały film ze stocków." },
    { title: "Slow hour coffee", video: "assets/video/stock_02_slow_hour_coffee.mp4", poster: "assets/img/stock_02_slow_hour_coffee.jpg",
      note: "Krótka reklama dla kawiarni, restauracji albo sklepu." },
  ],

  // Images or short looping mp4 files. thumb is the smaller preview, w/h its size.
  works: [
    { title: "Złote ETP-ki", file: "assets/work/zlote-etpki.mp4", thumb: "assets/work/thumb/zlote-etpki.jpg", w: 1280, h: 720 },
    { title: "Bold Move", file: "assets/work/bold-move.jpg", thumb: "assets/work/thumb/bold-move.jpg", w: 700, h: 700 },
    { title: "Pakiet na stream", file: "assets/work/stream-overlay.jpg", thumb: "assets/work/thumb/stream-overlay.jpg", w: 700, h: 876 },
    { title: "Between Banks", file: "assets/work/between-banks.jpg", thumb: "assets/work/thumb/between-banks.jpg", w: 700, h: 526 },
    { title: "Bird Cage", file: "assets/work/bird-cage.jpg", thumb: "assets/work/thumb/bird-cage.jpg", w: 700, h: 700 },
    { title: "Silence", file: "assets/work/silence.jpg", thumb: "assets/work/thumb/silence.jpg", w: 700, h: 876 },
    { title: "Hard Focus", file: "assets/work/hard-focus.jpg", thumb: "assets/work/thumb/hard-focus.jpg", w: 700, h: 700 },
    { title: "Grande", file: "assets/work/grande.jpg", thumb: "assets/work/thumb/grande.jpg", w: 700, h: 570 },
    { title: "Open Your Mind", file: "assets/work/open-your-mind.jpg", thumb: "assets/work/thumb/open-your-mind.jpg", w: 700, h: 526 },
    { title: "Clarity Lens", file: "assets/work/clarity-lens.jpg", thumb: "assets/work/thumb/clarity-lens.jpg", w: 700, h: 876 },
    { title: "Stellar", file: "assets/work/stellar.jpg", thumb: "assets/work/thumb/stellar.jpg", w: 700, h: 700 },
    { title: "Run", file: "assets/work/run.jpg", thumb: "assets/work/thumb/run.jpg", w: 700, h: 700 },
    { title: "Hope", file: "assets/work/hope.jpg", thumb: "assets/work/thumb/hope.jpg", w: 700, h: 900 },
    { title: "Louise", file: "assets/work/louise.jpg", thumb: "assets/work/thumb/louise.jpg", w: 700, h: 700 },
    { title: "Love or Feeling", file: "assets/work/love-or-feeling.jpg", thumb: "assets/work/thumb/love-or-feeling.jpg", w: 700, h: 526 },
    { title: "Premiere", file: "assets/work/premiere.jpg", thumb: "assets/work/thumb/premiere.jpg", w: 700, h: 876 },
    { title: "Spaceman", file: "assets/work/spaceman.jpg", thumb: "assets/work/thumb/spaceman.jpg", w: 700, h: 700 },
    { title: "Paris", file: "assets/work/paris.jpg", thumb: "assets/work/thumb/paris.jpg", w: 700, h: 876 },
    { title: "Flower", file: "assets/work/flower.jpg", thumb: "assets/work/thumb/flower.jpg", w: 700, h: 700 },
    { title: "Death Nature", file: "assets/work/death-nature.jpg", thumb: "assets/work/thumb/death-nature.jpg", w: 700, h: 448 },
    { title: "Japan", file: "assets/work/japan.jpg", thumb: "assets/work/thumb/japan.jpg", w: 700, h: 700 },
  ],

  // Party games. The film has sound and its own English file (see en.js).
  gameFilm: { title: "Minigry na imprezę", video: "assets/gry/film-pl.mp4", poster: "assets/gry/film-pl.webp" },
  // Entries with a video are shown bigger and play silently on screen.
  games: [
    { title: "Wilkołaki", video: "assets/gry/wilkolaki.mp4", image: "assets/gry/wilkolaki.webp",
      text: "W nocy wilki polują. W dzień cała ekipa szuka winnych." },
    { title: "Walka o podłogę", video: "assets/gry/walka-o-podloge.mp4", image: "assets/gry/walka-o-podloge.webp",
      text: "Do 30 graczy i pojedynki na czas. Wygrywasz, bierzesz pole rywala." },
    { title: "Kto z nas?", video: "assets/gry/kto-z-nas.mp4", image: "assets/gry/kto-z-nas.webp",
      text: "Głosujecie w tajemnicy, a ekran mówi, co ekipa o kim myśli." },
    { title: "Impostor", video: "assets/gry/impostor.mp4", image: "assets/gry/impostor.webp",
      text: "Wszyscy znają hasło. Jedna osoba udaje, że też." },
    { title: "Na tej samej fali", video: "assets/gry/fala.mp4", image: "assets/gry/fala.webp",
      text: "Jedno skojarzenie i cała ekipa celuje suwakiem." },
    { title: "Czyje to?", image: "assets/gry/czyje-to.webp",
      text: "Zdjęcia od Twoich znajomych. Reszta zgaduje, czyje są." },
    { title: "Ściemniacz", image: "assets/gry/sciemniacz.webp",
      text: "Zmyśl odpowiedź, w którą uwierzy reszta." },
    { title: "Tajne słowa", image: "assets/gry/tajne-slowa.webp",
      text: "Kapitan daje jedno słowo, drużyna szuka swoich pól." },
    { title: "Czółko", image: "assets/gry/minigra-czolko.webp",
      text: "Wszyscy wiedzą, kim jesteś. Oprócz Ciebie." },
    { title: "Ile to jest?", image: "assets/gry/ile-to-jest.webp",
      text: "Nikt nie zna odpowiedzi. Wygrywa najbliższy strzał." },
    { title: "Ankieta drużynowa", image: "assets/gry/ankieta-druzynowa.webp",
      text: "Dwie drużyny, jeden przycisk i trzy błędy." },
    { title: "Siatka pytań", image: "assets/gry/siatka-pytan.webp",
      text: "Kto pierwszy naciśnie na telefonie, ten odpowiada." },
    { title: "Quiz na życia", image: "assets/gry/quiz-na-zycia.webp",
      text: "Zła odpowiedź zabiera życie. Zostaje jedna osoba." },
  ],

  apps: [
    { title: "Czółko", text: "„Kim jestem?” w przeglądarce. Znajomi wchodzą z telefonu przez link albo kod QR, bez zakładania kont.",
      // Screenshots: { title, file, w, h }. A game with shots gets its own large block.
      shots: [
        { title: "Czółko, rozgrywka", file: "assets/gry/czolko-rozgrywka.webp", w: 1425, h: 900 },
        { title: "Czółko na telefonie", file: "assets/gry/czolko-telefon-gra.webp", w: 375, h: 844 },
        { title: "Czółko, głosowanie na telefonie", file: "assets/gry/czolko-telefon-glosowanie.webp", w: 375, h: 844 },
        { title: "Czółko, dołączanie do gry", file: "assets/gry/czolko-dolaczanie.webp", w: 1440, h: 900 },
        { title: "Czółko, wyniki", file: "assets/gry/czolko-wyniki.webp", w: 1425, h: 900 },
      ] },
  ],
};
