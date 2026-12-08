export const SITE = {
  name: "ADERON Design Group",
  shortName: "ADERON",
  founder: "Tommy",
  email: "aderondesigngroup@gmail.com",
  phoneDisplay: "+1 913 291 5127",
  phoneHref: "tel:+19132915127",
  whatsappDisplay: "+1 913 291 5127",
  serviceArea: "Serving Clients Across the United States.",
  licensingNote:
    "Project acceptance and professional services are subject to applicable state licensing and jurisdictional requirements.",
} as const;

export const WHATSAPP_MESSAGE =
  "Hello ADERON Design Group, I would like to discuss an architectural or engineering project and request a quotation.";

export const WHATSAPP_HREF = `https://wa.me/19132915127?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const EMAIL_HREF = `mailto:${SITE.email}`;

/** Published site origin, used for absolute social-preview URLs. */
export const SITE_ORIGIN = "https://aderondesigngroup.lovable.app";
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export function pageMeta(opts: { title: string; description: string; path: string }) {
  const title = `${opts.title} | ADERON Design Group`;
  return {
    meta: [
      { title },
      { name: "description", content: opts.description },
      { property: "og:title", content: title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}${opts.path}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: opts.description },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}${opts.path}` }],
  };
}
