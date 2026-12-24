import { createFileRoute } from "@tanstack/react-router";
import { APPS } from "@/lib/portal/apps";
import { SITE_URL } from "@/lib/portal/seo";

const STATIC_PATHS = [
  "/",
  "/plataforma",
  "/apps",
  "/criterio",
  "/marco-legal",
  "/planes",
  "/auditoria",
  "/contacto",
  "/demo",
  "/privacidad",
  "/terminos",
];

/** Sitemap público generado desde la misma fuente que el catálogo. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = SITE_URL || new URL(request.url).origin;
        const today = new Date().toISOString().slice(0, 10);
        const paths = [...STATIC_PATHS, ...APPS.map((app) => `/apps/${app.slug}`)];

        const urls = paths
          .map((path) => {
            const priority = path === "/" ? "1.0" : path === "/apps" ? "0.9" : "0.7";
            return `  <url>\n    <loc>${origin}${path === "/" ? "/" : path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
