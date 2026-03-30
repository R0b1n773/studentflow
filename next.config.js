/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['src'],
  },
  experimental: {
    optimizePackageImports: ['@/lib'],
  },
};

module.exports = nextConfig;
