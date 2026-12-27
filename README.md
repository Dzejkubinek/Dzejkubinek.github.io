<img src="assets/icon.svg" width="64" height="64" alt="">

# Portfolio Dzejkubinek

Strona portfolio na GitHub Pages: montaż shortów, grafiki i overlaye, aplikacje do zabawy (teleturnieje, gry imprezowe).

Adres: https://dzejkubinek.github.io

Czysty HTML, CSS i JS, bez budowania. Zmieniasz plik, robisz commit i push, a GitHub Pages po minucie pokazuje nową wersję.

## Co gdzie zmienić

Prawie wszystko jest w jednym pliku: [`js/content.js`](js/content.js).

| Co | Gdzie w `content.js` |
|---|---|
| Nick | `name` |
| E-mail, Discord, Instagram, TikTok, YouTube | `contact` (puste pole = przycisk się nie pokazuje) |
| Shorty | `shorts` |
| Grafiki, edity, overlaye | `works` |
| Gry i aplikacje | `apps` |
| Teleturnieje na scenie | `modes` (obrazki w `assets/gry/`) |
| Pytania w quizie | `quiz` |
| Pasek prac pod nickiem | `wall` |

Teksty sekcji, „O mnie” i cennik są w [`index.html`](index.html). Zmieniając cenę, popraw też [`en/index.html`](en/index.html) (ceny w euro).

## Wersja angielska

Adres: https://dzejkubinek.github.io/en/. Prace, zdjęcia i kontakt bierze z tego samego `content.js`, więc nową pracę dodajesz raz.

- Teksty sekcji: [`en/index.html`](en/index.html).
- Opisy prac, gier i pytania: [`js/en.js`](js/en.js), po lewej polski tekst, po prawej angielski. Tekst bez tłumaczenia pokaże się po polsku.

## Dodawanie shorta

GitHub odrzuca pliki powyżej 100 MB, a duże filmy wolno się ładują. Zmniejsz film do 720×1280 przed wrzuceniem (wychodzi około 3–8 MB):

```bash
ffmpeg -i "WEJSCIE.mp4" -vf "scale=720:1280:flags=lanczos" -c:v libx264 -preset slow -crf 24 -maxrate 3M -bufsize 6M -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart assets/video/nazwa.mp4
ffmpeg -ss 2 -i "WEJSCIE.mp4" -frames:v 1 -vf scale=720:-2 -q:v 4 assets/img/nazwa.jpg
```

Potem dopisz wpis w `shorts` w `content.js`.

## Dodawanie grafik i overlayów

1. Wrzuć pliki do `assets/work/` (najlepiej jpg do 1600 px, albo krótkie zapętlone mp4). Opcjonalnie mniejszy podgląd do `assets/work/thumb/`.
2. Dopisz je w `works`, np. `{ title: "Overlay na stream", file: "assets/work/overlay-01.jpg", thumb: "assets/work/thumb/overlay-01.jpg", w: 700, h: 394 }` (w i h to rozmiar podglądu).

## Podgląd lokalnie

```bash
python -m http.server 8000
```

i otwórz http://localhost:8000

Po zmianie w `css/` albo `js/` podbij numer `?v=` w `index.html` i `en/index.html`, wtedy przeglądarki od razu pobiorą nową wersję.
