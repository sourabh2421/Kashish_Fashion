import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import CartDrawer from '@/components/cart/CartDrawer';
import AuthModal from '@/components/auth/AuthModal';
import { Agentation } from 'agentation';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KASHISH FASHION — Handcrafted Luxury Indian Bridal & Haute Couture',
  description:
    'Discover timeless Indian bridal lehengas, royal zardozi embroidery, Banarasi tissue sarees, and luxury festive wear handcrafted by master artisans.',
  keywords: [
    'Bridal Lehenga',
    'Indian Haute Couture',
    'Zardozi Embroidery',
    'Kashish Fashion',
    'Banarasi Silk Saree',
    'Luxury Indian Wear',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-ivory text-charcoal font-sans flex flex-col min-h-screen">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CartDrawer />
        <AuthModal />
        {process.env.NODE_ENV === 'development' && <Agentation />}
      </body>
    </html>
  );
}
