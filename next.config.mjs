/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/waha',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
