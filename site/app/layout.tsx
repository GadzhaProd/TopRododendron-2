import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { site } from '@/content/meta';
import { shared } from '@/lib/page-meta';
import './globals.css';

// Newsreader 500 (optical sizes 6–72) for headings and big figures; Nunito Sans (opsz 6–12, weights 300–800) for
// everything else. Latin subset, self-hosted (DESIGN.md, Typography).
const newsreader = localFont({
  src: './fonts/newsreader-500-latin.woff2',
  weight: '500',
  style: 'normal',
  variable: '--font-newsreader',
  display: 'swap',
  // until it has loaded: Times New Roman stretched to its measure, a serif like it. Without this Next puts Arial first.
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});
const nunitoSans = localFont({
  src: './fonts/nunito-sans-latin.woff2',
  weight: '300 800',
  style: 'normal',
  variable: '--font-nunito-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: site.indexable, follow: site.indexable },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/img/logo/favicon.svg', type: 'image/svg+xml' },
      { url: '/img/logo/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/logo/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/img/logo/apple-touch-icon.png',
  },
  openGraph: shared(),
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#f1efea',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${newsreader.variable} ${nunitoSans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Naar de inhoud
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
