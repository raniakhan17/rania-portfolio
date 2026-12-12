import type { Metadata } from 'next';
import './globals.css';

const siteDescription = 'Rania Khan is an inventor, founder, designer and builder at USC’s Iovine and Young Academy, working across patented hardware, AI products and go-to-market.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rania-khan.com'),
  title: 'Rania Khan · Inventor, Founder, Designer, Builder',
  description: siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://www.rania-khan.com',
    siteName: 'Rania Khan',
    title: 'Rania Khan · Inventor, Founder, Designer, Builder',
    description: siteDescription,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Rania Khan: Inventor, Founder, Designer, Builder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rania Khan · Inventor, Founder, Designer, Builder',
    description: siteDescription,
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
