import { wpSitemap } from "@/lib/sitemaps";

export const dynamic = "force-static";
export const GET = () => wpSitemap("posts-page-1");
