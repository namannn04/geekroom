import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Bifrost case study is taken down while the Bifrost team reviews it; send old links to the list
      { source: "/case-studies/bifrost", destination: "/case-studies", permanent: false },
    ];
  },
};

export default nextConfig;
