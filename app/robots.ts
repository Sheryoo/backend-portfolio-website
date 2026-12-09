import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://my-portfolio-eight-dun-70.vercel.app/sitemap.xml' }
}
