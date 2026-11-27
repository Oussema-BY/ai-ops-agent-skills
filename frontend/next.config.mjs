const rawApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const apiBaseUrl = (
  rawApiUrl && rawApiUrl.length > 0 ? rawApiUrl : 'http://localhost:3001'
).replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/chat',
        destination: `${apiBaseUrl}/api/chat`,
      },
    ];
  },
};

export default nextConfig;
