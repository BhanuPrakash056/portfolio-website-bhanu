import bundleAnalyzer from '@next/bundle-analyzer';
import { createMDX } from 'fumadocs-mdx/next';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  // Write blog/index.html instead of both blog.html and a blog/ folder
  trailingSlash: true,
  reactStrictMode: true,
  // Put the styles in the page itself. Waiting for separate files left the
  // screen white for seconds on a slow connection.
  experimental: { inlineCss: true },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: false, // Enable Next.js image optimization
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Enable compression
  compress: true,
  // Enable production source maps for better debugging (optional, can disable for smaller bundles)
  productionBrowserSourceMaps: false,
};

export default withBundleAnalyzer(withMDX(config));
