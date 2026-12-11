import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PwaRegister from '@/components/PwaRegister';
import { getDict, LANGS } from '@/lib/i18n';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const isAr = lang === 'ar';
  return {
    title: {
      default: isAr ? 'واحة للتطوير العقاري — مجتمعات سكنية في القاهرة الجديدة والشيخ زايد' : 'Waha Developments — residential communities in New Cairo and Sheikh Zayed',
      template: isAr ? '%s — واحة للتطوير العقاري' : '%s — Waha Developments',
    },
    description: isAr
      ? 'مطوّر عقاري مصري: خمسة مشروعات سكنية في القاهرة الجديدة والشيخ زايد، بتقسيط داخلي حتى ٩ سنوات وتسليم في الموعد. (عرض تجريبي)'
      : 'An Egyptian property developer with five residential developments in New Cairo and Sheikh Zayed: in-house installments up to 9 years, delivered on the date we sign. (Demo build.)',
    manifest: '/waha/manifest.webmanifest',
    applicationName: isAr ? 'واحة' : 'Waha',
    icons: {
      icon: [
        { url: '/waha/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/waha/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: '/waha/icons/apple-touch-icon.png', sizes: '180x180' }],
    },
    openGraph: {
      title: isAr ? 'واحة للتطوير العقاري' : 'Waha Developments',
      description: isAr ? 'مجتمعات تُبنى لتبقى' : 'Communities built to last',
      type: 'website',
      images: ['/waha/img/hero-community.webp'],
    },
  };
}

export const viewport = {
  themeColor: '#2b3327',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return (
    <html lang={lang} dir={t.dir}>
      <head>
        <link rel="preload" href="/waha/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/waha/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        {lang === 'ar' && (
          <>
            <link rel="preload" href="/waha/fonts/amiri-400.woff2" as="font" type="font/woff2" crossOrigin="" />
            <link rel="preload" href="/waha/fonts/almarai-400.woff2" as="font" type="font/woff2" crossOrigin="" />
          </>
        )}
      </head>
      <body>
        <a className="skip-link" href="#main">
          {lang === 'ar' ? 'تجاوز إلى المحتوى' : 'Skip to content'}
        </a>
        <div className="demo-ribbon">
          {lang === 'ar'
            ? 'عرض تجريبي — الشركة والمشروعات والأسعار والشهادات بيانات نموذجية، والصور مولّدة بالذكاء الاصطناعي'
            : 'Demo build — the company, developments, prices and testimonials are sample data, and the images are AI-generated'}
        </div>
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
        <PwaRegister />
      </body>
    </html>
  );
}
