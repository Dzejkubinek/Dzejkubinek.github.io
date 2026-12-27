// =============================================================
//  Edit this file to change what the portfolio shows.
//  No build step: save, commit, push, and GitHub Pages updates.
// =============================================================

window.PORTFOLIO = {
  name: "Dzejkubinek",

  // Contact links. Leave a value empty ("") to hide that button.
  contact: {
    email: "",        // e.g. "twojmail@gmail.com"
    discord: "",      // e.g. "https://discord.com/users/123..." or invite link
    instagram: "",    // e.g. "https://instagram.com/twojnick"
    tiktok: "",       // e.g. "https://tiktok.com/@twojnick"
    youtube: "",      // e.g. "https://youtube.com/@twojkanal"
    github: "https://github.com/Dzejkubinek",
  },

  // Vertical shorts (9:16). Put files in assets/video and posters in assets/img.
  // Keep each video under ~15 MB (see README for the ffmpeg command).
  shorts: [
    {
      title: "Back to Earth",
      video: "assets/video/back_to_earth.mp4",
      poster: "assets/img/back_to_earth.jpg",
      tags: ["Wywiad + stock", "Animowane infografiki", "Napisy"],
      note: "Wywiad z pierwszą Brytyjką w kosmosie przeplatany animacjami: przeciążenie 5,5 g, kapsuła przy lądowaniu, Ziemia z orbity. Liczby, które da się zobaczyć, a nie tylko usłyszeć.",
    },
    {
      title: "Your old costume",
      video: "assets/video/aesthetic_01_old_costume.mp4",
      poster: "assets/img/aesthetic_01_old_costume.jpg",
      tags: ["Gadająca głowa", "Kolaż na papierze", "Kinetyczna typografia"],
      note: "Gadająca głowa zamieniona w kolaż: wycięte zdjęcia, ręczne szkice, przekreślone hasła i notatki pisane odręcznie na papierowym tle.",
    },
    {
      title: "It's the phone",
      video: "assets/video/aesthetic_06_its_the_phone.mp4",
      poster: "assets/img/aesthetic_06_its_the_phone.jpg",
      tags: ["Podcast", "Animowane ikony", "Spójna paleta"],
      note: "Fragment rozmowy rozpisany na proste animacje: lista porannych czynności, zegar doby, kartka do zapisania. Jedna paleta kolorów od początku do końca.",
    },
    {
      title: "Level four",
      video: "assets/video/aesthetic_05_level_four.mp4",
      poster: "assets/img/aesthetic_05_level_four.jpg",
      tags: ["Podcast", "Motion graphics", "Minimalizm"],
      note: "Podcast przełożony na minimalistyczne plansze: wybór postaci, ścieżki, króliki do gonienia. Każda myśl rozmówcy dostaje swój obrazek.",
    },
    {
      title: "11 000 metrów w dół",
      video: "assets/video/stock_01_11000_metres_down.mp4",
      poster: "assets/img/stock_01_11000_metres_down.jpg",
      tags: ["Stock footage", "Licznik głębokości", "Napisy"],
      note: "Zejście na dno oceanu złożone z ujęć stockowych. Licznik metrów i skala z boku prowadzą widza w dół, a napisy pojawiają się w rytm narracji.",
    },
    {
      title: "Slow hour coffee",
      video: "assets/video/stock_02_slow_hour_coffee.mp4",
      poster: "assets/img/stock_02_slow_hour_coffee.jpg",
      tags: ["Stock footage", "Typografia", "Klimat"],
      note: "Krótki poradnik o kawie: makro ujęcia, ciepła kolorystyka i mocne napisy, które da się przeczytać nawet bez dźwięku.",
    },
  ],

  // Graphics, edits and overlays. Put images (jpg/png/webp/gif) or short
  // looping mp4 files in assets/work and add one entry per file.
  // thumb (smaller preview) and w/h (thumb size, stops the page jumping) are optional.
  works: [
    { title: "Złote ETP-ki, czołówka gali", kind: "Animacja", file: "assets/work/zlote-etpki.mp4", thumb: "assets/work/thumb/zlote-etpki.jpg", w: 1280, h: 720 },
    { title: "Bold Move", kind: "Plakat", file: "assets/work/bold-move.jpg", thumb: "assets/work/thumb/bold-move.jpg", w: 700, h: 700 },
    { title: "Pakiet na stream", kind: "Overlay", file: "assets/work/stream-overlay.jpg", thumb: "assets/work/thumb/stream-overlay.jpg", w: 700, h: 876 },
    { title: "Between Banks", kind: "Plakat", file: "assets/work/between-banks.jpg", thumb: "assets/work/thumb/between-banks.jpg", w: 700, h: 526 },
    { title: "Silence", kind: "Plakat", file: "assets/work/silence.jpg", thumb: "assets/work/thumb/silence.jpg", w: 700, h: 876 },
    { title: "Hard Focus", kind: "Okładka płyty", file: "assets/work/hard-focus.jpg", thumb: "assets/work/thumb/hard-focus.jpg", w: 700, h: 700 },
    { title: "Grande", kind: "Edit", file: "assets/work/grande.jpg", thumb: "assets/work/thumb/grande.jpg", w: 700, h: 570 },
    { title: "Open Your Mind", kind: "Plakat", file: "assets/work/open-your-mind.jpg", thumb: "assets/work/thumb/open-your-mind.jpg", w: 700, h: 526 },
    { title: "Clarity Lens", kind: "Plakat", file: "assets/work/clarity-lens.jpg", thumb: "assets/work/thumb/clarity-lens.jpg", w: 700, h: 876 },
    { title: "Stellar", kind: "Okładka książki", file: "assets/work/stellar.jpg", thumb: "assets/work/thumb/stellar.jpg", w: 700, h: 700 },
    { title: "Kroqiet, ekran startowy", kind: "Overlay", file: "assets/work/kroqiet.jpg", thumb: "assets/work/thumb/kroqiet.jpg", w: 700, h: 394 },
    { title: "Run", kind: "Plakat", file: "assets/work/run.jpg", thumb: "assets/work/thumb/run.jpg", w: 700, h: 700 },
    { title: "Hope", kind: "Plakat", file: "assets/work/hope.jpg", thumb: "assets/work/thumb/hope.jpg", w: 700, h: 900 },
    { title: "Louise", kind: "Plakat", file: "assets/work/louise.jpg", thumb: "assets/work/thumb/louise.jpg", w: 700, h: 700 },
    { title: "Love or Feeling", kind: "Okładka", file: "assets/work/love-or-feeling.jpg", thumb: "assets/work/thumb/love-or-feeling.jpg", w: 700, h: 526 },
    { title: "Premiere", kind: "Okładka", file: "assets/work/premiere.jpg", thumb: "assets/work/thumb/premiere.jpg", w: 700, h: 876 },
    { title: "Spaceman", kind: "Plakat", file: "assets/work/spaceman.jpg", thumb: "assets/work/thumb/spaceman.jpg", w: 700, h: 700 },
    { title: "Paris", kind: "Plakat", file: "assets/work/paris.jpg", thumb: "assets/work/thumb/paris.jpg", w: 700, h: 876 },
    { title: "Flower", kind: "Okładka", file: "assets/work/flower.jpg", thumb: "assets/work/thumb/flower.jpg", w: 700, h: 700 },
    { title: "Death Nature", kind: "Okładka", file: "assets/work/death-nature.jpg", thumb: "assets/work/thumb/death-nature.jpg", w: 700, h: 448 },
    { title: "Japan", kind: "Okładka", file: "assets/work/japan.jpg", thumb: "assets/work/thumb/japan.jpg", w: 700, h: 700 },
  ],

  // Fun apps you built.
  apps: [
    {
      title: "ETP Games",
      kind: "Teleturnieje na stream",
      image: "assets/work/thumb/teleturniej-plansza.jpg",
      text: "Zestaw teleturniejów do prowadzenia na żywo: siatka pytań dla dwóch drużyn, quiz ABCD, pojedynki na czas, zgadywanie melodii. Prowadzący klika w panelu, a widzowie widzą planszę w OBS.",
      points: ["Panel prowadzącego", "Nakładki do OBS", "Własne pytania"],
    },
    {
      title: "Czółko · ETP",
      kind: "Gra imprezowa",
      text: "„Kim jestem?” w przeglądarce, w stylu teleturnieju. Prowadzący ma swój panel, znajomi dołączają z telefonu przez link albo kod QR, bez zakładania kont.",
      points: ["Panel prowadzącego", "Dołączanie przez QR", "Działa na telefonie"],
    },
    {
      title: "Nakładka",
      kind: "Narzędzie na Windows",
      text: "Półprzezroczysty obraz nad grą albo kalamburami, przez który da się klikać i rysować. Jeden mały plik .exe, bez instalatora, prawie zero obciążenia komputera.",
      points: ["~1,5 MB", "Zawsze na wierzchu", "Bez instalacji"],
    },
  ],
};
