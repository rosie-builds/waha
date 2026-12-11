import Link from 'next/link';
import { getDict } from '@/lib/i18n';
import { allUnitTypes, cityLabel } from '@/lib/data';
import { BASE, price } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'الوحدات والأسعار' : 'Units & prices',
    alternates: { canonical: `${BASE}/${lang}/units/` },
  };
}

export default async function UnitsPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const rows = allUnitTypes().sort((a, b) => a.unit.priceFrom - b.unit.priceFrom);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{t.units.eyebrow}</p>
          <h1>{t.units.title}</h1>
          <p>{t.units.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="table-scroll">
            <table className="data">
              <thead>
                <tr>
                  <th>{t.common.development}</th>
                  <th>{t.common.unitType}</th>
                  <th>{t.common.beds}</th>
                  <th>{t.common.area}</th>
                  <th>{t.common.startingPrice}</th>
                  <th>{t.common.delivery}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map(({ dev, unit }) => (
                  <tr key={`${dev.slug}-${unit.key}`}>
                    <td>
                      <Link className="cell-link" href={`/${lang}/developments/${dev.slug}`}>
                        {dev.name[lang]}
                      </Link>
                      <span className="cell-sub">{cityLabel[dev.city][lang]}</span>
                    </td>
                    <td className="cell-strong">{unit.name[lang]}</td>
                    <td>{unit.beds === 0 ? t.common.studio : unit.beds}</td>
                    <td>
                      {unit.areaFrom}
                      {unit.areaTo !== unit.areaFrom ? `–${unit.areaTo}` : ''} {lang === 'ar' ? 'م²' : 'm²'}
                    </td>
                    <td className="cell-strong">{price(unit.priceFrom, lang)}</td>
                    <td>{unit.delivery}</td>
                    <td>
                      <Link className="cell-link" href={`/${lang}/developments/${dev.slug}`}>
                        {t.common.viewDev}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="form-note" style={{ marginBlockStart: '1rem', maxWidth: '46rem' }}>
            {t.units.note}
          </p>
        </div>
      </section>
    </>
  );
}
