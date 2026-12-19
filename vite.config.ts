import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import { metaTags, pageMeta, type PagePath } from "./src/lib/site";

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * GitHub Pages has no SPA rewrites. Write one HTML file per route (about.html is
 * served at /about with a 200) carrying that page's title and share-preview tags,
 * so direct visits, crawlers and link previews see the right page. 404.html stays
 * a plain copy of the app for unknown URLs, which renders the in-app 404 page.
 */
function staticPagesPlugin(): Plugin {
  return {
    name: "static-pages-for-github-pages",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const template = fs.readFileSync(indexPath, "utf8");
      fs.writeFileSync(path.join(distDir, "404.html"), template);

      for (const route of Object.keys(pageMeta) as PagePath[]) {
        const tags = metaTags(route)
          .map((t) =>
            "title" in t
              ? `<title data-static-head>${escapeHtml(t.title)}</title>`
              : "name" in t
                ? `<meta name="${t.name}" content="${escapeHtml(t.content)}" data-static-head />`
                : `<meta property="${t.property}" content="${escapeHtml(t.content)}" data-static-head />`,
          )
          .join("\n    ");
        const html = template.replace(/<title>.*?<\/title>/s, tags);
        const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
        fs.writeFileSync(path.join(distDir, file), html);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPagesPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
