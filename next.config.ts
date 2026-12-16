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
      { source:'/bank', destination:'/janashakthi-banks', permanent:true },
      { source:'/what', destination:'/what-we-do', permanent:true },
      { source:'/what-we-do/social-mobilisation', destination:'/social-mobilisation', permanent:true },
      { source:'/what-we-do/special-project', destination:'/special-project', permanent:true },
      // /projects rendered the same page as /special-project; one URL avoids duplicate content.
      { source:'/projects', destination:'/special-project', permanent:true },
    ];
  },
};
export default nextConfig;
