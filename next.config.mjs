/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ['tinyurl.com', 'i.dummyjson.com', 'cdn.dummyjson.com'],
  },
};

export default nextConfig;
