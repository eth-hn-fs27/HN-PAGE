# HN-PAGE

Course website of "Foundations of AI and Statistical Learning", ETH Zurich Campus Heilbronn, spring 2027:

https://eth-hn-fs27.github.io/HN-PAGE/

Five days in two blocks with their agendas and materials, and a calendar with an `.ics` export.

## Commands

```bash
npm ci
```

```bash
npm run dev
```

`npm run build` checks the types and builds the site into `dist/`; `npm run preview` serves that build.

## Where things are

| File | Content |
|---|---|
| `src/data/days.ts` | the five days: agendas, links, materials, exercises. The helpers for links are at its top |
| `src/data/course.ts` | what holds for the whole course: name, place, hours, the two blocks, the GitHub organisation, the buttons of the home page |
| `public/viz/d<n>/<name>/` | the pages to click through, one folder per page: copies |
| `scripts/copy-materials.sh` | makes these copies; `live` compares what is online with the originals. `copy <name>` and `live <name>` take only the lines with that name |

A link set to `SOON` shows as "Soon" until its material exists. The calendar and its export follow from the dates in
`days.ts`.

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it on GitHub Pages. The site
lives under `/HN-PAGE/`: `base: './'` in `vite.config.ts` and the hash routing in `src/main.tsx` belong to that.
