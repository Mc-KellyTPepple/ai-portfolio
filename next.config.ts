import type { NextConfig } from "next";

// STATIC_EXPORT=1 is set only on the backup copy (a plain static site on another host). Vercel never sets it,
// so the main site is built exactly as before.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? { output: "export", images: { unoptimized: true } }
  : {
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
