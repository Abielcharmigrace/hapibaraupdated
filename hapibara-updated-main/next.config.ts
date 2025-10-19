import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Ensure proper handling of dynamic routes
  trailingSlash: false,
  // Enable static optimization for better performance
  output: 'standalone',
  // Handle API routes properly
  experimental: {
    serverComponentsExternalPackages: ['@neondatabase/serverless'],
  },
  // Ensure proper routing for dynamic segments
  async rewrites() {
    return [
      {
        source: '/api/v1/events/:id',
        destination: '/api/v1/events/:id',
      },
      {
        source: '/api/v1/recipes/:slug',
        destination: '/api/v1/recipes/:slug',
      },
    ];
  },
  // Handle redirects for common paths
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/home',
        permanent: false,
      },
      {
        source: '/profile',
        destination: '/home',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
