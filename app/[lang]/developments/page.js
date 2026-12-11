import { getDict } from '@/lib/i18n';
import { developments } from '@/lib/data';
import DevelopmentsFilter from '@/components/DevelopmentsFilter';
import { BASE } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'المشروعات' : 'Developments',
    alternates: { canonical: `${BASE}/${lang}/developments/` },
  };
}

export default async function DevelopmentsPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);

  const items = developments.map((d) => ({
    slug: d.slug,
    name: d.name,
    short: d.short,
    city: d.city,
    district: d.district,
    type: d.type,
    delivery: d.delivery,
    priceFrom: d.priceFrom,
    hero: d.hero,
  }));

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{t.devIndex.eyebrow}</p>
          <h1>{t.devIndex.title}</h1>
          <p>{t.devIndex.sub}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <DevelopmentsFilter items={items} lang={lang} t={t} />
        </div>
      </section>
    </>
  );
}
