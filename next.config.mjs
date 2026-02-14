
/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    config.module.rules.push({
      test: /pdf\.worker(\.min)?\.js$/,
      type: 'asset/resource',
    });
    return config;
  },
};

export default nextConfig;