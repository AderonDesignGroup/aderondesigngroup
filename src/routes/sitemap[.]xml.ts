import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { SITE_ORIGIN } from "@/lib/site";

const STATIC_PATHS = [
  "/",
  "/about",
  "/services",
  "/services/permit-drawings",
  "/projects",
  "/team",
  "/process",
  "/testimonials",
  "/faq",
  "/contact",
  "/book",
  "/privacy",
  "/terms",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = [
          ...STATIC_PATHS,
          ...services.map((s) => s.path),
          ...projects.map((p) => `/projects/${p.slug}`),
        ];
        const urls = [...new Set(paths)]
          .map((p) => `  <url><loc>${SITE_ORIGIN}${p === "/" ? "" : p}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
