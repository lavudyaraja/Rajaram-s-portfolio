/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    unoptimized: true,
  },

  trailingSlash: true,

  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/Rajaram-resume.pdf", permanent: false },
      // The articles are gone. TokenLoom carries the teaching on.
      { source: "/blog/:path*", destination: "/projects/tokenloom/", permanent: true },
    ];
  },

  // Old and test pages: reachable, but kept out of search results.
  async headers() {
    return ["/uicheck", "/new-about", "/education", "/about"].map(source => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
};

export default nextConfig;
