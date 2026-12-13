import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/app", destination: "/", permanent: true },
      {
        source: "/app/workout-wheel",
        destination: "/app/activity-wheel",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
