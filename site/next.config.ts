import type { NextConfig } from 'next';
import widths from './lib/image-widths.json';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  images: {
    // a static export has no image server: scripts/build-images.mjs makes WebP copies at these widths before `dev`
    // and `build`, and lib/image-loader.ts points next/image at them
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    // the frame is 1440 px; photos never need more than twice that on a 2x screen (shared with the copy script)
    deviceSizes: widths.deviceSizes,
    imageSizes: widths.imageSizes,
  },
};

export default nextConfig;
