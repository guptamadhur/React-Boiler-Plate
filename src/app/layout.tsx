import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import ServiceWorkerRegistration from './service-worker-registration';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'MG Space',
    template: '%s | MG Space',
  },
  description: 'Website --Madhur Gupta',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#317EFB',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
