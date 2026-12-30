import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync, writeFileSync } from "fs";

// Each of these pages is the same app with a title and an address of its own, so that search engines and shared links show it right (vercel.json)
const PAGES = [
  ["news", "News | Ibrahim Qasmi", "From my first Kaggle notebook to number one in the world: titles, hackathons, papers, talks and judging, year by year."],
  ["services", "Services | Ibrahim Qasmi", "Mentoring, machine learning models, AI apps, research, workshops and judging, with proof for each."],
  ["thoughts", "Thoughts | Ibrahim Qasmi", "What is on my mind, in short notes. And a box to ask me something."],
];
const ownPages = () => ({
  name: "own-pages",
  apply: "build" as const,
  writeBundle({ dir = "dist" }: { dir?: string }) {
    const html = readFileSync(path.join(dir, "index.html"), "utf8");
    for (const [page, title, text] of PAGES) writeFileSync(path.join(dir, `${page}.html`), html
      .replace(/<title>[^<]*/, `<title>${title}`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${text}`)
      .replace(/(<link rel="canonical" href="https:\/\/ibrahimqasmi\.com\/)/, `$1${page}`)
      .replace(/(<meta property="og:url" content="https:\/\/ibrahimqasmi\.com\/)/, `$1${page}`));
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), ownPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
