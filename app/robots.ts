import type { MetadataRoute } from "next";

const SITE_URL = (
  process.env.SITE_URL ||
  "https://jewelry-ecommerce-gamma.vercel.app"
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/api/",
        "/checkout/",
        "/account/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}