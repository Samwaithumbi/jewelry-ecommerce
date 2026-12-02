import type { MetadataRoute } from "next";
import { getActiveProducts } from "./actions/home/get-featured-products";

export default async function sitemap():
  Promise<MetadataRoute.Sitemap> {

  const baseUrl = process.env.NEXTAUTH_URL!;

  const products = await getActiveProducts();

  const staticRoutes = [
    "",
    "/products",
    "/collections",
    "/about",
    "/contact",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productEntries = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: product.updatedAt ?? undefined,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...productEntries];
}