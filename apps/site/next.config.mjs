import { createMDX } from "fumadocs-mdx/next";

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  experimental: {
    useTypeScriptCli: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "docs.platform.azmara.io" }],
        destination: "https://platform.azmara.io/docs/:path*",
        permanent: true,
      },
      // The Vercel project's default address still answers; send it to the real domain so links
      // and search rankings do not split across two hosts.
      {
        source: "/:path*",
        has: [{ type: "host", value: "docs-azmara-io.vercel.app" }],
        destination: "https://platform.azmara.io/:path*",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(config);
