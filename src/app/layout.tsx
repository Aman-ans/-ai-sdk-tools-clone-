import Footer from '@/components/Footer';
import Header from '@/components/Header';
import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Nebula Interface',
    template: '%s | Nebula Interface',
  },
  description:
    'A dark, spacious foundation for immersive single-page experiences built with Next.js 14 and Tailwind CSS.',
  icons: {
    icon: '/favicon.svg',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#050505',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Nebula Interface',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="bg-background text-foreground">
        <Header />
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 pb-12 pt-28 sm:px-10 md:px-16">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
