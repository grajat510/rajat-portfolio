/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'arise-awake-lighthouse.novaaicodestudio.com' },
    ],
  },
}

module.exports = nextConfig
