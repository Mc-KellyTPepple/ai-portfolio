import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old address now forwards every path to the main address.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ai-portfolio-pearl-ten.vercel.app" }],
        destination: "https://mckelly-pepple.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
