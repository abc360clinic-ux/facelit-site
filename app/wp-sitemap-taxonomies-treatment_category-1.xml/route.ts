import { wpSitemap } from "@/lib/sitemaps";

export const dynamic = "force-static";
export const GET = () => wpSitemap("taxonomies-treatment_category-1");
