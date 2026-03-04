import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://mindfarm.com'),
  title: 'MindFarm Inc. | Leadership Mental Fitness & Emotional Resilience',
  description: 'MindFarm strengthens the inner operating system of leaders. Science-backed mental fitness training for emerging leaders and high-potential talent. Build clarity, emotional regulation, and strategic response under pressure.',
  keywords: [
    'leadership mental fitness',
    'emotional resilience training',
    'executive coaching',
    'leadership development',
    'mental fitness for leaders',
    'emotional regulation',
    'executive presence',
    'burnout prevention',
    'mindfulness training',
    'high-potential talent development',
    'leadership coaching',
    'stress management for leaders',
    'corporate mental fitness',
    'emerging leaders program',
    'leadership resilience'
  ],
  authors: [{ name: 'MindFarm Inc.' }],
  creator: 'MindFarm Inc.',
  publisher: 'MindFarm Inc.',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'MindFarm Inc.',
    title: 'MindFarm Inc. | Leadership Mental Fitness & Emotional Resilience',
    description: 'Building the inner architecture of emerging leaders and high-potential talent. Science-backed mental fitness training for clarity, emotional regulation, and strategic response under pressure.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'MindFarm - Leadership Mental Fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MindFarm Inc. | Leadership Mental Fitness & Emotional Resilience',
    description: 'Building the inner architecture of emerging leaders and high-potential talent. Science-backed mental fitness training.',
    images: ['https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&h=630&fit=crop'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MindFarm Inc.',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://mindfarm.com',
    logo: '/logo.svg',
    description: 'Leadership Mental Fitness & Emotional Resilience training for emerging leaders and high-potential talent.',
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      availableLanguage: 'English',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      offerCount: 3,
    },
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Leadership Mental Fitness Training',
    provider: {
      '@type': 'Organization',
      name: 'MindFarm Inc.',
    },
    description: 'Structured, science-backed mental fitness training for emerging leaders. Develop clarity, emotional regulation, and strategic response under pressure.',
    serviceType: 'Leadership Development',
    areaServed: 'Worldwide',
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
