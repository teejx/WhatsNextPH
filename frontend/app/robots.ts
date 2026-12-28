import { MetadataRoute } from 'next';
import { getSiteUrl } from '../lib/site';

const AI_TRAINING_BOTS = [
  'GPTBot',
  'CCBot',
  'Bytespider',
  'ClaudeBot',
  'anthropic-ai',
  'Amazonbot',
  'meta-externalagent',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: AI_TRAINING_BOTS,
        disallow: ['/'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/wp-admin/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
