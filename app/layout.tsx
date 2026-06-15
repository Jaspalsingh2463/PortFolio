import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Syne } from 'next/font/google';
import './globals.css';

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  display: 'swap',
  variable: '--font-jetbrains'
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  display: 'swap',
  variable: '--font-syne'
});

export const metadata: Metadata = {
  title: 'Portfolio - Jaspal singh',
  description:
    'Jaspal singh - Engineering student. Engineering student passionate about AI, DSA, and App Development, continuously learning, building projects, and turning ideas into impactful solutions.',
  keywords: ['Jaspal singh', 'developer', 'portfolio', 'React', 'C', 'C++', 'Python', 'AI', 'ML'],
  authors: [{ name: 'Jaspal singh' }],
  openGraph: {
    title: 'Jaspal singh - Developer Portfolio',
    description:
      'Engineering student passionate about AI, DSA, and App Development, continuously learning, building projects, and turning ideas into impactful solutions.',
    type: 'website',
    siteName: 'Jaspal singh Portfolio',
    url: 'https://github.com/Jaspalsingh2463'
  },
  icons: {
    icon: ['/favicon.ico', { url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png'
  }
};

export const viewport: Viewport = {
  themeColor: '#050a0e'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jaspal singh',
    jobTitle: 'Engineering student',
    url: 'https://github.com/Jaspalsingh2463',
    sameAs: [
      'https://github.com/Jaspalsingh2463',
      'https://www.linkedin.com/in/jaspal-singh-b9a0963a2/'
    ]
  };

  return (
    <html lang="en" className={`${jetbrains.variable} ${syne.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
