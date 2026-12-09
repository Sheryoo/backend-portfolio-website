import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const siteUrl = 'https://my-portfolio-eight-dun-70.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Sherif Shaaban — Backend Engineer & Systems Architect',
  description: 'Sherif Shaaban is a Backend Engineer building scalable Node.js and TypeScript systems, reliable APIs, and production-grade software.',
  applicationName: 'Sherif Shaaban Portfolio',
  authors: [{ name: 'Sherif Shaaban', url: 'https://github.com/sheryoo' }],
  creator: 'Sherif Shaaban',
  keywords: ['Sherif Shaaban', 'Backend Engineer', 'Node.js', 'TypeScript', 'Strapi', 'PostgreSQL', 'Systems Architecture'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Sherif Shaaban — Backend Engineer & Systems Architect',
    description: 'Production backend engineering, database architecture, integrations, and distributed systems.',
    siteName: 'Sherif Shaaban',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Sherif Shaaban — Backend Engineer / Systems Architect' }],
  },
  twitter: { card: 'summary_large_image', title: 'Sherif Shaaban — Backend Engineer', description: 'Production backend systems, reliable APIs, and maintainable software.', images: ['/opengraph-image'] },
  icons: { icon: '/icon.svg' },
  alternates: { canonical: siteUrl },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#000c24', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${poppins.variable} ${geistMono.variable} antialiased`}>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
