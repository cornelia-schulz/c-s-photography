/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/cornelia-schulz-photography/image/upload/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'farm*.staticflickr.com',
        pathname: '/*/*_b.jpg',
        search: '',
      },
    ],
  },
  async redirects() 
  {
    return [
      {
        source: '/landscapes',
        destination: '/gallery',
        permanent: false
      }
    ]
  }
}

module.exports = nextConfig
