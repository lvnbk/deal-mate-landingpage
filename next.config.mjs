/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export — deploy lên Cloudflare Pages / bất kỳ static host nào.
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Sinh ra /privacy/index.html thay vì /privacy.html → URL sạch trên static host.
  trailingSlash: true,
};

export default nextConfig;
