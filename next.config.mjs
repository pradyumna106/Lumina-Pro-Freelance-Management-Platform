/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'vm-6ndismxhv33jdsu97ym2qc0e.vusercontent.net',
    '*.vusercontent.net',
  ],
}

export default nextConfig
