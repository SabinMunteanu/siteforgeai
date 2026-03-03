import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SiteForge AI - AI-Powered Website Generator for Local Businesses',
  description: 'Generate stunning, conversion-optimized websites for local businesses in seconds using AI. No coding required. Start free today.',
  keywords: ['AI website generator', 'local business website', 'website builder', 'AI', 'SaaS'],
  authors: [{ name: 'SiteForge AI' }],
  openGraph: {
    title: 'SiteForge AI - AI-Powered Website Generator',
    description: 'Generate stunning websites for local businesses in seconds using AI.',
    type: 'website',
    locale: 'en_US',
    siteName: 'SiteForge AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SiteForge AI - AI-Powered Website Generator',
    description: 'Generate stunning websites for local businesses in seconds using AI.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
