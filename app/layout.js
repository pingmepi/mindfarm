import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://mindfarm.com'),
  title: 'MindFarm Inc. | Mental Fitness for Founders & Leadership Teams',
  description: 'You built the company. Now build the founder who can hold it. MindFarm delivers precision mental fitness training for founders and leadership teams operating under sustained pressure.',
  keywords: [
    'mental fitness for founders',
    'founder mental health',
    'leadership mental fitness',
    'emotional resilience training',
    'executive coaching founders',
    'startup founder burnout',
    'leadership development',
    'founder operating system',
    'emotional regulation leaders',
    'executive presence',
    'mindfulness for founders',
    'startup leadership coaching',
    'founder cohort',
    'mental fitness training',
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
    title: 'MindFarm Inc. | Mental Fitness for Founders',
    description: 'Precision mental fitness for founders who lead under pressure. Science-backed training for clarity, emotional regulation, and sustainable high performance.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'MindFarm - Mental Fitness for Founders',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MindFarm Inc. | Mental Fitness for Founders',
    description: 'Precision mental fitness for founders who lead under pressure.',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=630&fit=crop'],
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
    description: 'Precision mental fitness for founders and leadership teams operating under sustained pressure.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'rafi@mindfarminc.com',
      contactType: 'sales',
      availableLanguage: 'English',
    },
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Founder Mental Fitness Training',
    provider: { '@type': 'Organization', name: 'MindFarm Inc.' },
    description: 'Science-backed mental fitness training for founders. 90-minute doorway sessions and 8-week cohort programmes.',
    serviceType: 'Leadership Development',
    areaServed: 'Worldwide',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is MindFarm therapy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. MindFarm is performance training for your inner operating system — not clinical, not therapeutic. Think of it as precision conditioning: the way elite athletes train the body, we train the mind for leadership performance.',
        },
      },
      {
        '@type': 'Question',
        name: 'How is MindFarm different from an executive coach?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Coaching addresses what you do — strategy, behaviours, decisions. MindFarm addresses the inner state you are operating from when you do it. Both are valuable, but they work at different levels.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to commit to the full 8 weeks upfront?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Start with a Doorway Session and decide from there. Most founders who do the 90-minute session choose to continue because they feel the difference.',
        },
      },
    ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
