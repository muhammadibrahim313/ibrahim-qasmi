import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync, writeFileSync } from "fs";

// /news is the same app with a title and an address of its own, so that search engines and shared links show it right (vercel.json)
const newsPage = () => ({
  name: "news-page",
  apply: "build" as const,
  writeBundle({ dir = "dist" }: { dir?: string }) {
    const title = "News | Ibrahim Qasmi", text = "From my first Kaggle notebook to number one in the world: titles, hackathons, papers, talks and judging, year by year.";
    writeFileSync(path.join(dir, "news.html"), readFileSync(path.join(dir, "index.html"), "utf8")
      .replace(/<title>[^<]*/, `<title>${title}`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${text}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${text}`)
      .replace(/(<link rel="canonical" href="https:\/\/ibrahimqasmi\.com\/)/, "$1news")
      .replace(/(<meta property="og:url" content="https:\/\/ibrahimqasmi\.com\/)/, "$1news"));
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), newsPage()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
