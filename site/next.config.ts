import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    // the frame is 1440 px; photos never need more than twice that on a 2x screen
    deviceSizes: [360, 390, 480, 640, 768, 900, 1024, 1280, 1440, 1920, 2880],
    imageSizes: [64, 96, 128, 192, 256, 320, 400],
    // in `next dev` the optimizer serves the same files; set to true only to debug an image
  },
};

export default nextConfig;
