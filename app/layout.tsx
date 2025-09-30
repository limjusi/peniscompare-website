import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import React from 'react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Penis Size Comparison Tool - Average Penis Size by Country | peniscompare.co',
  description: 'Free penis size comparison tool with global statistics. Compare average penis sizes by country, penis length worldwide, and penis size calculator. Based on scientific research with 13.9cm global average.',
  keywords: [
    'penis size comparison',
    'average penis size',
    'penis size by country',
    'global penis statistics',
    'penis length comparison',
    'world penis size data',
    'penis size calculator',
    'penis measurement tool',
    'penis size research',
    'international penis study',
    'average penis length',
    'penis size worldwide',
    'penis size chart',
    'penis size statistics',
    'normal penis size',
    'penis size survey',
    'penis dimensions',
    'male anatomy statistics',
    'penis size facts',
    'penis size database'
  ].join(', '),
  authors: [{ name: 'peniscompare.co Research Team' }],
  creator: 'peniscompare.co',
  publisher: 'peniscompare.co',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://peniscompare.co'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Penis Size Comparison Tool - Average Penis Size Statistics | peniscompare.co',
    description: 'Compare penis sizes worldwide with scientific data. Free tool with country comparisons, average penis length statistics, and global penis size data based on research.',
    url: 'https://peniscompare.co',
    siteName: 'peniscompare.co',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Penis Size Comparison Tool - Global Penis Size Statistics',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Penis Size Comparison - Average Penis Size by Country | peniscompare.co',
    description: 'Compare penis sizes worldwide with scientific data. Free penis size calculator with country comparisons and global average penis length statistics.',
    images: ['/twitter-image.png'],
    creator: '@peniscompare',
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense */}
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4610450060813012"
          crossOrigin="anonymous"
        />
        
        {/* Favicon - Multiple formats for better mobile support */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍆</text></svg>" />
        <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍆</text></svg>" />
        <link rel="shortcut icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍆</text></svg>" />
        <meta name="msapplication-TileImage" content="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍆</text></svg>" />
        
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebApplication",
                  "@id": "https://peniscompare.co/#webapp",
                  "name": "Penis Size Comparison Tool",
                  "description": "Free online tool to compare penis sizes with global statistics, country data, and scientific research.",
                  "url": "https://peniscompare.co",
                  "applicationCategory": "HealthApplication",
                  "operatingSystem": "Web Browser",
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD"
                  },
                  "featureList": [
                    "Penis size comparison by country",
                    "Global penis size statistics",
                    "Animal and object size references",
                    "Scientific research data",
                    "Privacy-focused measurements"
                  ]
                },
                {
                  "@type": "Organization",
                  "@id": "https://peniscompare.co/#organization",
                  "name": "peniscompare.co",
                  "url": "https://peniscompare.co",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://peniscompare.co/logo.png"
                  },
                  "sameAs": [
                    "https://twitter.com/peniscompare"
                  ]
                },
                {
                  "@type": "Dataset",
                  "@id": "https://peniscompare.co/#dataset",
                  "name": "Global Penis Size Statistics",
                  "description": "Comprehensive dataset of penis sizes by country based on scientific research and studies.",
                  "creator": {
                    "@id": "https://peniscompare.co/#organization"
                  },
                  "keywords": [
                    "penis size",
                    "global statistics",
                    "country comparison",
                    "scientific research"
                  ],
                  "measurementTechnique": "Scientific studies and research papers",
                  "variableMeasured": "Penis length in centimeters and inches"
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://peniscompare.co/#faq",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "What is the average penis size globally?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The global average penis size is 13.9 cm (5.5 inches) based on scientific research and studies from around the world."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "How accurate is this penis size data?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Our data is based on peer-reviewed scientific studies and research papers. We compile data from multiple sources to provide the most accurate global statistics available."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Is my data private when using this tool?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, all measurements are processed locally in your browser. We do not store, track, or transmit any personal measurement data."
                      }
                    }
                  ]
                }
              ]
            })
          }}
        />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#1f2937" />
        <meta name="color-scheme" content="dark light" />
        <link rel="canonical" href="https://peniscompare.co" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} bg-primary min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
