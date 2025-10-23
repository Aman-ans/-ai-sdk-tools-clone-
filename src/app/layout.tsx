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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="bg-background text-foreground">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-18 px-6 py-12 sm:px-10 md:px-16">
          {children}
        </div>
      </body>
    </html>
  );
}
