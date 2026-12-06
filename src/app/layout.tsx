import DictionaryProvider from '@/components/providers/DictionaryProvider';
import ReactQueryProvider from '@/components/providers/ReactQueryProvider';
import LayoutTemplates from '@/components/templates/LayoutTemplates';
import { CATEGORIES, FAQ_ITEMS } from '@/data/content';
import { getDictionary, Locale } from '@/lib/dictionary';
import '@/styles/globals.css';
import { THEME_INIT_SCRIPT } from '@/components/ui/ThemeToggle';
import { HeroUIProvider } from '@heroui/system';
import type { Metadata, Viewport } from 'next';
import { Anton, Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import Script from 'next/script';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf8' },
    { media: '(prefers-color-scheme: dark)', color: '#131315' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.wartiwanindustri.com/'),
  title: {
    default:
      'PT. Wartiwan Industri Nusantara | Pabrik & Manufaktur Tas Brand Fashion Bandung, Jawa Barat',
    template: '%s | Pabrik Tas Bandung — Wartiwan Industri',
  },
  description:
    'Pabrik & manufaktur tas B2B/OEM untuk brand fashion di Bandung dan Jawa Barat sejak 2001. Kapasitas 10.000+ unit/bulan, minimal order 50 pcs. Partner resmi 3Second, Greenlight, dan Mills.',
  keywords: [
    'Pabrik Tas Bandung',
    'Manufaktur Tas Bandung',
    'Manufaktur Tas Jawa Barat',
    'Pabrik Tas Brand Fashion Bandung',
    'Vendor Tas Brand Fashion Jawa Barat',
    'Konveksi Tas B2B Bandung',
    'Maklon Tas Bandung',
    'Jasa Pembuatan Tas Custom Bandung',
    'Vendor Tas 3Second',
    'Supplier Tas Mills',
    'Manufaktur Tas Lokal Kualitas Ekspor',
    'Custom Backpack Manufacturer Indonesia',
    'Produksi Tas Skala Besar',
    'Original Equipment Manufacturer Tas',
    'Wartiwan Industri Nusantara',
    'Wartiwan Industrial',
    'Wartiwan Industri',
    'Tas Custom Bandung',
    'Konveksi Tas Terbaik Jawa Barat',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '7182l0rzGamHxCiQcAhUU1dXF6KMBDy0eDoOT7sfMRA',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.wartiwanindustri.com/',
    title:
      'PT. Wartiwan Industri Nusantara — Pabrik Tas Brand Fashion Bandung & Jawa Barat',
    description:
      'Manufaktur tas spesialis B2B & OEM di Cibiru, Bandung, Jawa Barat. Kapasitas 10.000+ unit/bulan, minimal order 50 pcs. Dipercaya 3Second, Greenlight, dan Mills.',
    siteName: 'Wartiwan Industri Nusantara',
    locale: 'id_ID',
    images: [
      {
        url: '/assets/facility/tempat produksi.png',
        width: 1200,
        height: 630,
        alt: 'Fasilitas Produksi Pabrik Tas PT. Wartiwan Industri Nusantara di Bandung, Jawa Barat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'PT. Wartiwan Industri Nusantara | Pabrik Tas Brand Fashion Bandung',
    description:
      'Manufaktur tas OEM & B2B untuk brand fashion di Bandung dan Jawa Barat sejak 2001.',
    images: ['/assets/facility/tempat produksi.png'],
  },
  category: 'manufacturing',
  alternates: {
    canonical: 'https://www.wartiwanindustri.com/',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = (cookieStore.get('NEXT_LOCALE')?.value || 'id') as Locale;

  const dict = await getDictionary(locale);

  // JSON-LD for SEO (Organization + LocalBusiness + OfferCatalog + FAQPage)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      '@id': 'https://www.wartiwanindustri.com/#organization',
      name: 'PT. Wartiwan Industri Nusantara',
      alternateName: ['Wartiwan Industri', 'Pabrik Tas Wartiwan Bandung'],
      url: 'https://www.wartiwanindustri.com/',
      logo: 'https://www.wartiwanindustri.com/assets/logo/logo-wartiwan.png',
      image:
        'https://www.wartiwanindustri.com/assets/facility/tempat%20produksi.png',
      foundingDate: '2001',
      telephone: '+62-812-2070-9584',
      email: 'wartiwanindustrial@gmail.com',
      description: metadata.description,
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Jl. Mekarjati RT 03 RW 05, Pasir Biru, Kec. Cibiru',
        addressLocality: 'Bandung',
        addressRegion: 'Jawa Barat',
        postalCode: '40615',
        addressCountry: 'ID',
      },
      areaServed: [
        { '@type': 'City', name: 'Bandung' },
        { '@type': 'AdministrativeArea', name: 'Jawa Barat' },
        { '@type': 'Country', name: 'Indonesia' },
      ],
      knowsAbout: [
        'Manufaktur Tas Brand Fashion',
        'Pabrik Tas OEM Bandung',
        'Konveksi Tas B2B Jawa Barat',
        'Produksi Tas Custom Cordura & YKK',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+62-812-2070-9584',
        contactType: 'sales',
        areaServed: 'ID',
        availableLanguage: ['Indonesian', 'English'],
      },
      sameAs: [
        'https://www.instagram.com/wartiwanindustri/',
        'https://www.tiktok.com/@wartiwanindustri',
        'https://www.linkedin.com/company/pt-wartiwan-industri-nusantara/',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Lini Produksi Tas Custom OEM & B2B',
        itemListElement: CATEGORIES.map((cat, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: `Produksi ${cat.name} Custom Bandung`,
            description: cat.desc,
            url: `https://www.wartiwanindustri.com/produk/${cat.slug}`,
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return (
    // suppressHydrationWarning: class `dark` ditambahkan skrip tema sebelum hydration.
    <html
      lang="id"
      className={`${anton.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        data-palette="emas-perak"
        className="bg-[var(--paper)] text-[var(--ink)] antialiased"
      >
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <HeroUIProvider>
          <ReactQueryProvider>
            <DictionaryProvider>
              <LayoutTemplates dict={dict}>{children}</LayoutTemplates>
            </DictionaryProvider>
          </ReactQueryProvider>
        </HeroUIProvider>
      </body>
    </html>
  );
}
