// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Script from 'next/script'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Smart POS - Modern POS for Multi-store Retailers',
  description: 'Manage inventory, billing, and analytics across all stores from one dashboard. Perfect for Small Businesses, Retailers, Supermarkets, and more.',
  keywords: ['POS System', 'Multi-store Retail', 'Inventory Management', 'Retail POS', 'Supermarket POS', 'Small Business POS'],
  authors: [{ name: 'Smart POS SaaS' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://smartpos.example.com',
    title: 'Smart POS - Modern POS for Multi-store Retailers',
    description: 'Manage inventory, billing, and analytics across all stores from one dashboard.',
    siteName: 'Smart POS SaaS',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart POS Dashboard Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart POS for Multi-store Retailers',
    description: 'Manage inventory, billing, and analytics across all stores from one dashboard.',
    images: ['/og-image.jpg'],
    creator: '@smartpos',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="canonical" href="https://smartpos.example.com" />
        <meta name="theme-color" content="#0ea5e9" />
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How does the free trial work?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'You get full access to all features for 14 days, no credit card required.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I use Smart POS offline?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes, our offline mode allows you to continue processing sales and syncs data when you are back online.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What types of businesses use Smart POS?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Small businesses, retailers, supermarkets, cafes, restaurants, boutiques, and multi-store chains.',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen antialiased`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}