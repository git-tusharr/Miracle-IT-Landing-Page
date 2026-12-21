/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  async rewrites() {
    return [
      { source: '/meta/aiml', destination: '/MetaAds/aiml-landing/' },
      { source: '/meta/aiml/', destination: '/MetaAds/aiml-landing/' },
      { source: '/meta/data-analytics', destination: '/MetaAds/data-analytics-landing/' },
      { source: '/meta/data-analytics/', destination: '/MetaAds/data-analytics-landing/' },
      { source: '/meta/data-science', destination: '/MetaAds/data-science-landing/' },
      { source: '/meta/data-science/', destination: '/MetaAds/data-science-landing/' },
      { source: '/meta/fullstack', destination: '/MetaAds/fullstack-landing/' },
      { source: '/meta/fullstack/', destination: '/MetaAds/fullstack-landing/' },
      { source: '/meta/full-stack', destination: '/MetaAds/fullstack-landing/' },
      { source: '/meta/full-stack/', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/aiml', destination: '/MetaAds/aiml-landing/' },
      { source: '/MetaAds/aiml/', destination: '/MetaAds/aiml-landing/' },
      { source: '/MetaAds/data-analytics', destination: '/MetaAds/data-analytics-landing/' },
      { source: '/MetaAds/data-analytics/', destination: '/MetaAds/data-analytics-landing/' },
      { source: '/MetaAds/data-science', destination: '/MetaAds/data-science-landing/' },
      { source: '/MetaAds/data-science/', destination: '/MetaAds/data-science-landing/' },
      { source: '/MetaAds/fullstack', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/fullstack/', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/full-stack', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/full-stack/', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/miracle-it-fullstack-landing', destination: '/MetaAds/fullstack-landing/' },
      { source: '/MetaAds/miracle-it-fullstack-landing/', destination: '/MetaAds/fullstack-landing/' }
    ];
  },
  async headers() {
    return [
      {
        source: '/MetaAds/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow'
          }
        ]
      },
      {
        source: '/meta/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow'
          }
        ]
      }
    ];
  }
};

export default nextConfig;
