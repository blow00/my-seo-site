import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'SEO Starter Hub',
    template: '%s | SEO Starter Hub'
  },
  description: 'Learn keyword research, on-page SEO, technical SEO & link building in plain English—rank faster.',
  keywords: ['SEO starter', 'keyword research', 'on-page SEO', 'technical SEO', 'link building'],
  openGraph: {
    title: 'SEO Starter Hub',
    description: 'A single page that sums up SEO chapters 1-6 and ships with robots.txt + sitemap.',
    url: 'https://yourdomain.vercel.app',
    siteName: 'SEO Starter Hub',
    images: [{ url: 'https://yourdomain.vercel.app/og.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: 'https://yourdomain.vercel.app' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Replace with your own Google verification string */}
        <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE" />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <header className="p-6 bg-white shadow">
          <h1 className="text-2xl font-bold">SEO Starter Hub</h1>
        </header>
        <main className="max-w-3xl mx-auto p-6">{children}</main>
        <footer className="text-center text-sm text-gray-500 p-6">
          © 2025 SEO Starter Hub - Plain-English tutorials
        </footer>
      </body>
    </html>
  )
}