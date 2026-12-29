import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'Marc Delon — Full-Stack Developer & B3 IA & Big Data',
  description:
    'Portfolio de NZENANG TCHOUANTCHEU MARC DELON, étudiant en Bachelor 3 IA & Big Data à KEYCE Cameroun et développeur Full-Stack chez Karbura SA (React, Next.js, Node.js).',
  keywords: ['portfolio', 'développeur', 'react', 'nodejs', 'nextjs', 'IA', 'Big Data', 'cameroun', 'marc delon', 'KEYCE', 'Karbura SA'],
  authors: [{ name: 'NZENANG TCHOUANTCHEU MARC DELON' }],
  icons: {
    icon: '/MD.jpg',
    shortcut: '/MD.jpg',
    apple: '/MD.jpg',
  },
  openGraph: {
    title: 'Marc Delon — Full-Stack Developer Portfolio',
    description: 'Développeur Full-Stack React JS, Node.js et Next.js basé à Douala, Cameroun.',
    type: 'website',
    images: ['/MD.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
