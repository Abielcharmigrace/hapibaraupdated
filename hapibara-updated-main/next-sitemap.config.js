/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://hapibara.vercel.app',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [
    '/api/*',
    '/auth/*',
    '/_next/*',
    '/admin/*',
  ],
  additionalPaths: async (config) => [
    await config.transform(config, '/home'),
    await config.transform(config, '/events'),
    await config.transform(config, '/recipes'),
    await config.transform(config, '/store'),
    await config.transform(config, '/impact'),
    await config.transform(config, '/landing'),
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/auth/', '/_next/', '/admin/'],
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_BASE_URL || 'https://hapibara.vercel.app'}/sitemap.xml`,
    ],
  },
}
