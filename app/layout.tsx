import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sayı Macerası — Eğlenceli Matematik Oyunu',
  description:
    '8-10 yaş grubu çocuklar için eğlenceli, oyunlaştırılmış Türkçe toplama ve çıkarma matematik macerası.',
  openGraph: {
    title: 'Sayı Macerası — Eğlenceli Matematik Oyunu',
    description:
      '8-10 yaş grubu çocuklar için eğlenceli, oyunlaştırılmış Türkçe toplama ve çıkarma matematik macerası.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sayı Macerası — Eğlenceli Matematik Oyunu',
    description:
      '8-10 yaş grubu çocuklar için eğlenceli, oyunlaştırılmış Türkçe toplama ve çıkarma matematik macerası.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F5F9FF] text-[#1E293B] font-sans antialiased selection:bg-sky-200 selection:text-sky-950"
      >
        {children}
      </body>
    </html>
  );
}
