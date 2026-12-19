import { Property } from '../models/Property.js';
import { env } from '../config/env.js';

export const generateSitemap = async (_req, res, next) => {
  try {
    const baseUrl = env.sitePublicUrl;
    const staticRoutes = [
      '/',
      '/delhi',
      '/dehradun',
      '/gujarat',
      '/properties',
      '/list-property',
      '/about',
      '/contact',
      '/privacy-policy',
      '/terms',
    ];

    const properties = await Property.find({ status: 'Available' })
      .select('slug updatedAt')
      .lean();

    const today = new Date().toISOString().split('T')[0];

    const urls = [
      ...staticRoutes.map(
        (route) => `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === '/' || route === '/properties' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.length <= 10 ? '0.9' : '0.7'}</priority>
  </url>`
      ),
      ...properties.map(
        (p) => `
  <url>
    <loc>${baseUrl}/properties/${p.slug}</loc>
    <lastmod>${new Date(p.updatedAt || Date.now()).toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
      ),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}
</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
};
