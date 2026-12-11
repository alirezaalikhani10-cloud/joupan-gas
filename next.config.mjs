/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'joupangas.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
};

export default nextConfig;
