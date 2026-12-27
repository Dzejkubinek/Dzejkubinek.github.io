// =============================================================
//  Edit this file to change what the portfolio shows.
//  No build step: save, commit, push, and GitHub Pages updates.
// =============================================================

window.PORTFOLIO = {
  name: "Dzej Dzej",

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
  // Example:
  //   { title: "Overlay na stream", file: "assets/work/overlay-01.png", kind: "Overlay" },
  //   { title: "Animowany alert",   file: "assets/work/alert.mp4",      kind: "Animacja" },
  works: [],

  // Fun apps you built.
  apps: [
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
