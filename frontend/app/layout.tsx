import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '../styles/globals.css';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CookieBanner } from '../components/CookieBanner';
import { getSiteUrl } from '../lib/site';

const newsreader = localFont({
  src: [
    {
      path: './fonts/newsreader-latin-opsz-normal.woff2',
      weight: '200 800',
      style: 'normal',
    },
    {
      path: './fonts/newsreader-latin-opsz-italic.woff2',
      weight: '200 800',
      style: 'italic',
    },
  ],
  variable: '--font-editorial-serif',
  display: 'swap',
});

const inter = localFont({
  src: [
    {
      path: './fonts/inter-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-editorial-sans',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'WhatsNextPH',
    template: '%s | WhatsNextPH',
  },
  description:
    'WhatsNextPH is a modern Filipino digital magazine covering Philippine news, technology innovations, archipelago travel, contemporary lifestyle, and curated trending stories.',
  keywords: [
    'WhatsNextPH',
    'Philippines',
    'Philippine News',
    'Filipino',
    'Technology',
    'Travel',
    'Lifestyle',
    'Trending',
    'Digital Magazine',
  ],
  authors: [{ name: 'WhatsNextPH Editorial Desk', url: siteUrl }],
  creator: 'WhatsNextPH',
  publisher: 'WhatsNextPH',
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': `${siteUrl}/feed.xml`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: siteUrl,
    siteName: 'WhatsNextPH',
    title: 'WhatsNextPH',
    description:
      'Curated stories in news, technology breakthroughs, archipelago journeys, and contemporary culture from the Philippines.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WhatsNextPH',
    description:
      'Curated stories in news, technology breakthroughs, archipelago journeys, and contemporary culture from the Philippines.',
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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon-48x48.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

const SITELINK_SECTIONS = [
  {
    name: 'News',
    description: 'Latest Philippine news, brand announcements, and national dispatches.',
    url: `${siteUrl}/news`,
  },
  {
    name: 'Tech',
    description: 'Smartphones, gadgets, telecom, fintech, and technology news in the Philippines.',
    url: `${siteUrl}/tech`,
  },
  {
    name: 'Lifestyle',
    description: 'Dining, wellness, home, events, and contemporary Filipino lifestyle stories.',
    url: `${siteUrl}/lifestyle`,
  },
  {
    name: 'Travel',
    description: 'Hotels, resorts, staycations, and travel destinations across the Philippines.',
    url: `${siteUrl}/travel`,
  },
  {
    name: 'Trending',
    description: 'Curated trending stories and highlights across the Philippines.',
    url: `${siteUrl}/trending`,
  },
  {
    name: 'About',
    description: 'About WhatsNextPH — our editorial mission, coverage pillars, and team.',
    url: `${siteUrl}/about`,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${siteUrl}/#organization`,
                  name: 'WhatsNextPH',
                  alternateName: "What's Next PH",
                  url: siteUrl,
                  logo: {
                    '@type': 'ImageObject',
                    url: `${siteUrl}/favicon-192x192.png`,
                    width: 192,
                    height: 192,
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': `${siteUrl}/#website`,
                  url: siteUrl,
                  name: 'WhatsNextPH',
                  alternateName: ["What's Next PH", "WHAT'S NEXT PH"],
                  publisher: { '@id': `${siteUrl}/#organization` },
                  inLanguage: 'en-PH',
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: `${siteUrl}/search?q={search_term_string}`,
                    'query-input': 'required name=search_term_string',
                  },
                },
                ...SITELINK_SECTIONS.map((item) => ({
                  '@type': 'SiteNavigationElement',
                  name: item.name,
                  description: item.description,
                  url: item.url,
                })),
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
        {/* Skip to Content for Screen Readers & Keyboard Navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-white focus:outline-2 focus:outline-zinc-400"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main-content" className="grow">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
