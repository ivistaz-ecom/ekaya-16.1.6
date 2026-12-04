import './globals.css';
import Script from 'next/script';
import 'aos/dist/aos.css';
import AppShell from '../components/common/AppShell';
import { Poppins } from 'next/font/google';
import { jsonLd, organizationSchema, websiteSchema } from '../lib/schema';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://ekaya-spaces.com'),
  openGraph: {
    type: 'website',
    siteName: 'Ekaya Spaces',
    images: [
      {
        url: 'https://ekaya-spaces.com/home/Banner1.jpg',
        secureUrl: 'https://ekaya-spaces.com/home/Banner1.jpg',
        type: 'image/jpeg',
        width: 1920,
        height: 1080,
        alt: 'Ekaya Spaces',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://ekaya-spaces.com/home/Banner1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/app/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-TDTF8V4X');`}
        </Script>
        {/* End Google Tag Manager */}

        <link
          rel="preload"
          href="/logo.svg"
          as="image"
          type="image/svg+xml"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/home/Banner-1-Mobile.jpg"
          as="image"
          media="(max-width: 1023px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/home/Banner1.jpg"
          as="image"
          media="(min-width: 1024px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }}
        />
      </head>
      <body className={poppins.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-TDTF8V4X"
            height="0" 
            width="0" 
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
