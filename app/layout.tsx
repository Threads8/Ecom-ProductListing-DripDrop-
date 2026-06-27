import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Footer from '@/app/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'DripDrop — Premium Sneaker Marketplace',
  description: 'Your one-stop destination for the most exclusive and authentic sneakers. Shop premium kicks from Nike, Adidas, Puma and more.',
  keywords: ['sneakers', 'shoes', 'nike', 'adidas', 'puma', 'premium', 'streetwear', 'kicks'],
  openGraph: {
    title: 'DripDrop — Premium Sneaker Marketplace',
    description: 'Your one-stop destination for the most exclusive and authentic sneakers.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}