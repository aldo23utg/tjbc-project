import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
      }
    : {
        async redirects() {
          return [
            {
              source: "/landing-page",
              destination: "/",
              permanent: true,
            },
          ];
        },
      }),
};

export default nextConfig;
