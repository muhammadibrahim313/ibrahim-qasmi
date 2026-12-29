<div align="center">

# ibrahimqasmi.com

The source code of my personal website.

[![Website](https://img.shields.io/badge/Live-ibrahimqasmi.com-0A66C2?style=flat-square)](https://ibrahimqasmi.com)
[![Research](https://img.shields.io/badge/Research-research.ibrahimqasmi.com-4B5563?style=flat-square)](https://research.ibrahimqasmi.com)
[![Academic](https://img.shields.io/badge/Academic-academic.ibrahimqasmi.com-4B5563?style=flat-square)](https://academic.ibrahimqasmi.com)
[![Kaggle](https://img.shields.io/badge/Kaggle-ibrahimqasimi-20BEFF?style=flat-square&logo=kaggle&logoColor=white)](https://www.kaggle.com/ibrahimqasimi)

</div>

## The idea

Every dot on this site is one thing I've done: a contest, a notebook, a project, a class, an article, a paper. All of them stand in rings around me on the first screen, the oldest closest to me. When you scroll, the same dots fly into the next picture:

| Section | What the dots show |
|---|---|
| What the dots are | six kinds, six colours |
| How close to first | a target: the closer to the middle, the better the place |
| Things I've built | each dot lands next to its project |
| I teach what I learn | circles of people, as big as the number of people |
| Home is Sahiwal | a world map with my city in the middle |
| Three years, month by month | a column for every month |
| Say salaam | all of them write سلام |

Point at a dot and it tells you what it is. A click opens the proof. [ibrahimqasmi.com/everything](https://ibrahimqasmi.com/everything) has all of them as a list, with search and filters.

## Built with

- Vite, React and TypeScript. The dots are plain canvas, without a library
- `scripts/prerender.mjs` puts the text into the HTML, so the pages can be read before any script runs
- Bricolage Grotesque, a typeface by Mathieu Triay, served from the site itself
- `public/llms.txt` and `public/robots.txt`, so search engines and AI assistants read the site correctly

## Run it locally

You need Node.js 18 or newer.

```sh
git clone https://github.com/muhammadibrahim313/ibrahim-qasmi.git
cd ibrahim-qasmi
npm install
npm run dev
```

Then open http://localhost:8080.

Other scripts:

```sh
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

## Editing

**A new thing:** add one line to [`src/data/everything.ts`](src/data/everything.ts) and a new dot appears, in every picture and in the list. The top of that file explains the letters.

| What | Where |
|---|---|
| Texts of a section | `src/site/`, one file for each section |
| Links, profiles, quotes | `src/site/texts.ts` |
| Colours, sizes, spacing | `src/index.css` |
| Where the dots stand | `src/dots/layouts.ts` |
| How they move | `src/dots/engine.ts` |
| News | the research site has the list, this site shows the newest three |

Every push to `main` goes live on [ibrahimqasmi.com](https://ibrahimqasmi.com) within a minute.

## Contact

[Website](https://ibrahimqasmi.com) · [LinkedIn](https://www.linkedin.com/in/ibrahimqasmi313/) · [Topmate](https://topmate.io/ibrahim_qasmi) · [GitHub](https://github.com/muhammadibrahim313)
