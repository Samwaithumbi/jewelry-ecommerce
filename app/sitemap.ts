
import type { MetadataRoute } from "next";
import { getActiveProducts } from "./actions/home/get-featured-products";

// Always use your canonical production website URL.
const SITE_URL = (
  process.env.SITE_URL ||
  "https://jewelry-ecommerce-gamma.vercel.app"
).replace(/\/+$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Public static routes that actually exist in your application.
  const staticRoutes = [
    "",
    "/products",
    "/collections",
    "/about",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8,
    })
  );

  // Retrieve only active products.
  const products = await getActiveProducts();

  const productEntries: MetadataRoute.Sitemap = products
    .filter(
      (product) =>
        typeof product.slug === "string" &&
        product.slug.trim().length > 0
    )
    .map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified: product.updatedAt ?? undefined,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  // Prevent duplicate URLs.
  const allEntries = [...staticEntries, ...productEntries];

  const uniqueEntries = Array.from(
    new Map(
      allEntries.map((entry) => [entry.url, entry])
    ).values()
  );

  return uniqueEntries;
}
