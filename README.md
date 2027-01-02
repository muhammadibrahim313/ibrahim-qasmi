<div align="center">

# ibrahimqasmi.com

The source code of my personal website.

[![Website](https://img.shields.io/badge/Live-ibrahimqasmi.com-0A66C2?style=flat-square)](https://ibrahimqasmi.com)
[![Research](https://img.shields.io/badge/Research-research.ibrahimqasmi.com-4B5563?style=flat-square)](https://research.ibrahimqasmi.com)
[![Academic](https://img.shields.io/badge/Academic-academic.ibrahimqasmi.com-4B5563?style=flat-square)](https://academic.ibrahimqasmi.com)
[![Kaggle](https://img.shields.io/badge/Kaggle-ibrahimqasimi-20BEFF?style=flat-square&logo=kaggle&logoColor=white)](https://www.kaggle.com/ibrahimqasimi)

</div>

## About

This is where I keep everything in one place: my Kaggle work as Pakistan's youngest 3x Kaggle Grandmaster, the hackathons I've won, my research, the people I mentor, and what I write about along the way.

My research and academic pages live on their own subdomains, linked above.

## What's on the site

- **Home and About:** who I am and what I'm working on now
- **Achievements:** Kaggle competition results, hackathon wins and competitive programming
- **Skills and Projects:** what I work with and things I've built, with links to code and demos
- **Experience and Education:** where I've worked and my degree at BZU
- **Mentorship and community:** Topmate, teaching, BTAJI Crew and the events I've hosted or judged
- **Publications:** two journal papers, preprints and papers under review
- **Blogs:** competition write-ups and notes, including my CSIRO solution
- **Recommendations and testimonials:** what people I've worked with say
- **Contact:** how to reach me

## Built with

- Vite, React and TypeScript
- Tailwind CSS and shadcn/ui
- React Router for pages
- `public/llms.txt` and `public/robots.txt` so search engines and AI assistants read the site correctly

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

Each section is a component in `src/components/` (for example `Achievements.tsx`, `Projects.tsx`, `Blogs.tsx`), and `src/pages/Index.tsx` decides which sections show and in what order. Images live in `src/assets/`.

Every push to `main` goes live on [ibrahimqasmi.com](https://ibrahimqasmi.com) within a minute.

## Contact

[Website](https://ibrahimqasmi.com) · [LinkedIn](https://www.linkedin.com/in/ibrahimqasmi313/) · [Topmate](https://topmate.io/ibrahim_qasmi) · [GitHub](https://github.com/muhammadibrahim313)
