# Portfolio

Moje portfolio: [portfolio-rosy-iota-29.vercel.app](https://portfolio-rosy-iota-29.vercel.app)

Strona w dwóch językach (PL/EN) z projektami, doświadczeniem, umiejętnościami i kontaktem. Każdy projekt ma własną podstronę z opisem architektury, procesu powstawania i wniosków.

## Stack

- Next.js 16 (App Router) i React 19 z React Compilerem
- TypeScript
- Tailwind CSS 4
- next-themes (tryb jasny i ciemny)
- Vercel (wdrożenie z gałęzi `main`)

## Co jest w środku

- Wersje językowe przez segment `[locale]` i middleware przekierowujący `/` na `/pl`
- Treści trzymane w plikach `src/data/*.ts`, więc dodanie projektu czy technologii to zmiana danych, a nie komponentów
- Sekcja umiejętności, która sama wylicza, w których projektach użyto danej technologii
- Metadane pod podgląd linków (Open Graph), sitemap, robots.txt i hreflang
- Strony statyczne generowane przy buildzie

## Uruchomienie

```bash
cd portfolio
npm install
npm run dev
```

Strona będzie pod `http://localhost:3000/pl`.
