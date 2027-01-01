/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/en/privacy-policy", permanent: false },
      { source: "/terms-and-conditions", destination: "/en/terms-and-conditions", permanent: false },
      { source: "/services", destination: "/ja/service-japan", permanent: true },
      { source: "/prices", destination: "/ja/service-japan", permanent: true },
      { source: "/staff", destination: "/ja/our-team", permanent: true },
      { source: "/en/services", destination: "/en/service-japan", permanent: true },
      { source: "/en/prices", destination: "/en/service-japan", permanent: true },
      { source: "/en/staff", destination: "/en/our-team", permanent: true },
      { source: "/:locale/tour-cambodia", destination: "/:locale/service-tours", permanent: true },
      { source: "/:locale/tour-phnom-penh-amazing", destination: "/:locale/tour-phnom-penh", permanent: true },
      { source: "/:locale/tour-phnom-penh-vital-discovery", destination: "/:locale/tour-phnom-penh", permanent: true },
      { source: "/:locale/tour-phnom-penh-royal-palace", destination: "/:locale/tour-phnom-penh-half-day", permanent: true },
      { source: "/:locale/tour-phnom-penh-museum-wat-phnom", destination: "/:locale/tour-phnom-penh-half-day", permanent: true },
      { source: "/:locale/tour-bokor-mountain", destination: "/:locale/service-tours", permanent: true },
      { source: "/:locale/tour-kampot-kep", destination: "/:locale/service-tours", permanent: true },
      { source: "/guest-register", destination: "/guest-register/tabata", permanent: false },
      { source: "/ja/business-network", destination: "/ja/why-foundation", statusCode: 301 },
      { source: "/en/business-network", destination: "/en/why-foundation", statusCode: 301 },
      { source: "/zh/business-network", destination: "/zh/why-foundation", statusCode: 301 },
      { source: "/business-network", destination: "/ja/why-foundation", statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      { source: "/guest-register/tabata", destination: "/guest-register-tabata.html" },
    ];
  },
};
export default nextConfig;
