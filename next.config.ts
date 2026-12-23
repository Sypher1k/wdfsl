import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }, { protocol: 'https', hostname: 'cdn.sanity.io' }],
    localPatterns: [
      { pathname: '/images/**', search: '' },
      { pathname: '/images/home_hero_main.webp', search: '?v=2' },
    ],
  },
  async redirects() {
    return [
      { source:'/bank', destination:'/janashakthi-banks', statusCode:301 },
      { source:'/what', destination:'/what-we-do', statusCode:301 },
      { source:'/what-we-do/social-mobilisation', destination:'/social-mobilisation', statusCode:301 },
      { source:'/what-we-do/special-project', destination:'/special-project', statusCode:301 },
      // /projects rendered the same page as /special-project; one URL avoids duplicate content.
      { source:'/projects', destination:'/special-project', statusCode:301 },
    ];
  },
};
export default nextConfig;
