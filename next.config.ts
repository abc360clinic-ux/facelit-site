import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async headers() {
    // facelit-site.vercel.app and every preview URL serve the whole site: keep them out of search (facelit.in unaffected)
    return [{ source: "/:path*", has: [{ type: "host", value: ".*\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  async redirects() {
    return [
      // facelit.in is the main address (canonicals, sitemap, GSC, old WP site): send www to it, keeping the path
      { source: "/:path(.*)", has: [{ type: "host", value: "www.facelit.in" }], destination: "https://facelit.in/:path", permanent: true },
      { source: "/feed", destination: "/blog/", permanent: true },
      { source: "/feed/:path*", destination: "/blog/", permanent: true },
      { source: "/tag/:path*", destination: "/blog/", permanent: true },
      { source: "/blog/feed/:path*", destination: "/blog/", permanent: true },
      // sitemaps as on WordPress: robots.txt names /sitemap.xml, which (like /sitemap_index.xml) 301s to the
      // /wp-sitemap.xml index; the index and its 8 files are served from app/wp-sitemap*.xml/ (lib/sitemaps.ts)
      { source: "/sitemap.xml", destination: "/wp-sitemap.xml", statusCode: 301 },
      { source: "/sitemap_index.xml", destination: "/wp-sitemap.xml", statusCode: 301 },
    ];
  },
  async rewrites() {
    // old jpg/png upload URLs (Google Images, hotlinks) -> converted webp
    return [
      // static hrefs baked into the old markup (e.g. /appointment/) point at WP REST; serve them from the new routes
      { source: "/wp-json/facelit/v1/call-go", destination: "/api/call-go/" },
      { source: "/wp-json/facelit/v1/whatsapp-go", destination: "/api/whatsapp-go/" },
      { source: "/wp-content/uploads/:path*.:ext(jpg|jpeg|png)", destination: "/wp-content/uploads/:path*.webp" },
    ];
  },
};

export default nextConfig;
