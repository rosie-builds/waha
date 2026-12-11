import Link from 'next/link';
import { notFound } from 'next/navigation';
import AmenityIcon from '@/components/AmenityIcon';
import EnquiryForm from '@/components/EnquiryForm';
import { getDict, LANGS } from '@/lib/i18n';
import { amenities as amenityData, cityLabel, developments, site, typeLabel } from '@/lib/data';
import { BASE, monthly, price, priceShort } from '@/lib/format';

export function generateStaticParams() {
  const out = [];
  LANGS.forEach((lang) => {
    developments.forEach((dev) => out.push({ lang, slug: dev.slug }));
  });
  return out;
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const dev = developments.find((d) => d.slug === slug);
  if (!dev) return {};
  return {
    title: dev.name[lang],
    description: dev.short[lang],
    alternates: { canonical: `${BASE}/${lang}/developments/${dev.slug}/` },
    openGraph: { images: [`${BASE}${dev.hero}`] },
  };
}

export default async function DevelopmentPage({ params }) {
  const { lang, slug } = await params;
  const dev = developments.find((d) => d.slug === slug);
  if (!dev) notFound();
  const t = getDict(lang);
  const devAmenities = amenityData.filter((a) => dev.amenities.includes(a.key));
  const galleryAlt = [lang === 'ar' ? 'منظر عام' : 'general view', lang === 'ar' ? 'صور داخلية' : 'interior view', lang === 'ar' ? 'منطقة الخدمات' : 'amenity view'];

  return (
    <>
      <section className="dev-hero">
        <img src={`${BASE}${dev.hero}`} alt={`${dev.name[lang]} — ${dev.district[lang]}`} fetchPriority="high" />
        <div className="wrap dev-hero-inner">
          <nav className="breadcrumb" aria-label="breadcrumb">
            <Link href={`/${lang}`}>{t.nav.home}</Link>
            <span>/</span>
            <Link href={`/${lang}/developments`}>{t.nav.developments}</Link>
            <span>/</span>
            <span>{dev.name[lang]}</span>
          </nav>
          <h1>{dev.name[lang]}</h1>
          <p>{dev.short[lang]}</p>
          <div className="fact-strip">
            <div className="fact">
              <span>{t.common.from}</span>
              <strong>{priceShort(dev.priceFrom, lang)}</strong>
            </div>
            <div className="fact">
              <span>{t.common.delivery}</span>
              <strong>{dev.delivery}</strong>
            </div>
            <div className="fact">
              <span>{t.common.land}</span>
              <strong>
                {dev.land} {t.common.feddan}
              </strong>
            </div>
            <div className="fact">
              <span>{t.common.units}</span>
              <strong>{dev.units}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap detail-layout">
          <div>
            <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '46rem' }}>
              <p className="eyebrow">{t.detail.overview}</p>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
                {cityLabel[dev.city][lang]} · {typeLabel[dev.type][lang]}
              </h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1.02rem' }}>{dev.intro[lang]}</p>
              <ul className="highlights">
                {dev.highlights.map((h) => (
                  <li key={h.en}>{h[lang]}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginBlockStart: 'clamp(2rem, 4vw, 3rem)' }}>
              <div className="gallery">
                {dev.gallery.map((src, i) => (
                  <figure key={src}>
                    <img
                      src={`${BASE}${src}`}
                      alt={`${dev.name[lang]} — ${galleryAlt[i] ?? galleryAlt[0]}`}
                      loading="lazy"
                      width="1600"
                      height="1067"
                    />
                  </figure>
                ))}
              </div>
            </div>

            <div style={{ marginBlockStart: 'clamp(2.5rem, 5vw, 4rem)' }}>
              <div className="section-head">
                <p className="eyebrow">{t.detail.unitTypes}</p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>{t.detail.unitTypes}</h2>
                <p>{t.detail.unitTypesSub}</p>
              </div>
              <div className={`unit-cards ${dev.unitTypes.length >= 4 ? 'unit-cards--four' : ''}`}>
                {dev.unitTypes.map((u) => (
                  <div className="unit-card" key={u.key}>
                    <h3>{u.name[lang]}</h3>
                    <dl>
                      <div>
                        <dt>{t.common.area}</dt>
                        <dd>
                          {u.areaFrom}
                          {u.areaTo !== u.areaFrom ? `–${u.areaTo}` : ''} {lang === 'ar' ? 'م²' : 'm²'}
                        </dd>
                      </div>
                      <div>
                        <dt>{t.common.beds}</dt>
                        <dd>{u.beds === 0 ? t.common.studio : u.beds}</dd>
                      </div>
                      <div>
                        <dt>{t.common.startingPrice}</dt>
                        <dd>{priceShort(u.priceFrom, lang)}</dd>
                      </div>
                      <div>
                        <dt>{t.common.delivery}</dt>
                        <dd>{u.delivery}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBlockStart: 'clamp(2.5rem, 5vw, 4rem)' }}>
              <div className="section-head">
                <p className="eyebrow">{t.detail.plans}</p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>{t.detail.plans}</h2>
                <p>{t.detail.plansSub}</p>
              </div>
              <div className="table-scroll">
                <table className="data">
                  <thead>
                    <tr>
                      <th>{t.common.down}</th>
                      <th>{t.common.years}</th>
                      <th>{t.common.monthly}</th>
                      <th>{t.common.discount}</th>
                      <th>{lang === 'ar' ? 'الإجمالي بعد الخصم' : 'Total after discount'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dev.plans.map((p) => {
                      const total = Math.round((dev.priceFrom * (1 - p.discount / 100)) / 1000) * 1000;
                      return (
                        <tr key={`${p.down}-${p.years}`}>
                          <td className="cell-strong">{p.down}%</td>
                          <td>{p.years}</td>
                          <td>{price(monthly(total, p.down, p.years), lang)}</td>
                          <td>{p.discount ? `${p.discount}%` : '—'}</td>
                          <td>
                            {price(total, lang)}
                            <span className="cell-sub">
                              {lang === 'ar' ? 'على سعر البداية' : 'on the starting price'} · {priceShort(dev.priceFrom, lang)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ marginBlockStart: 'clamp(2.5rem, 5vw, 4rem)' }}>
              <div className="section-head">
                <p className="eyebrow">{t.detail.location}</p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>{t.detail.location}</h2>
                <p>{t.detail.locationSub}</p>
              </div>
              <div className="split" style={{ alignItems: 'stretch' }}>
                <div className="map-panel">
                  <svg viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="none">
                    <rect width="400" height="300" fill="#f6efe5" />
                    <g stroke="#e3d5c2" strokeWidth="1">
                      <line x1="0" y1="40" x2="400" y2="40" />
                      <line x1="0" y1="80" x2="400" y2="80" />
                      <line x1="0" y1="120" x2="400" y2="120" />
                      <line x1="0" y1="160" x2="400" y2="160" />
                      <line x1="0" y1="200" x2="400" y2="200" />
                      <line x1="0" y1="240" x2="400" y2="240" />
                      <line x1="50" y1="0" x2="50" y2="300" />
                      <line x1="100" y1="0" x2="100" y2="300" />
                      <line x1="150" y1="0" x2="150" y2="300" />
                      <line x1="200" y1="0" x2="200" y2="300" />
                      <line x1="250" y1="0" x2="250" y2="300" />
                      <line x1="300" y1="0" x2="300" y2="300" />
                      <line x1="350" y1="0" x2="350" y2="300" />
                    </g>
                    <path d="M0 210 C 90 200, 150 150, 250 150 S 360 120, 400 96" fill="none" stroke="#d3c0a8" strokeWidth="9" />
                    <path d="M0 210 C 90 200, 150 150, 250 150 S 360 120, 400 96" fill="none" stroke="#fbf7f1" strokeWidth="3" strokeDasharray="10 8" />
                    <path d="M120 0 C 130 70, 190 110, 210 180 S 230 260, 240 300" fill="none" stroke="#d3c0a8" strokeWidth="6" />
                    <circle cx="200" cy="150" r="52" fill="none" stroke="#a9532f" strokeWidth="1" strokeDasharray="4 5" opacity="0.55" />
                    <circle cx="200" cy="150" r="26" fill="none" stroke="#a9532f" strokeWidth="1" strokeDasharray="4 5" opacity="0.4" />
                  </svg>
                  <div className="map-pin">
                    <strong>{dev.name[lang]}</strong>
                    <span>{dev.district[lang]}</span>
                  </div>
                </div>
                <div>
                  <div className="distance-list">
                    {dev.distances.map((d) => (
                      <div key={d.label.en}>
                        <span>{d.label[lang]}</span>
                        <strong>
                          {d.minutes} {t.common.min}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <p className="form-note" style={{ marginBlockStart: '1rem' }}>
                    {lang === 'ar'
                      ? 'خريطة توضيحية بالمسافات، وليست خريطة جغرافية دقيقة.'
                      : 'An indicative distance sketch, not a geographic map.'}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginBlockStart: 'clamp(2.5rem, 5vw, 4rem)' }}>
              <div className="section-head">
                <p className="eyebrow">{t.detail.amenities}</p>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>{t.detail.amenities}</h2>
              </div>
              <div className="amenity-grid">
                {devAmenities.map((a) => (
                  <div className="amenity" key={a.key}>
                    <AmenityIcon name={a.icon} />
                    <span>{a[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="sticky-aside">
            <div className="brochure">
              <h3>{t.detail.brochureTitle}</h3>
              <p>{t.detail.brochureBody}</p>
              <button type="button" className="btn btn--ghost btn--wide" disabled aria-disabled="true">
                {t.common.brochure}
              </button>
              <span className="brochure-note">{t.common.brochureNote}</span>
            </div>

            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>{t.detail.enquiryTitle}</h3>
              <p className="form-note" style={{ marginBottom: '1rem' }}>{t.detail.enquiryBody}</p>
              <EnquiryForm lang={lang} t={t} mode="enquiry" developments={developments} defaultDev={dev.slug} compact />
            </div>

            <div className="brochure" style={{ background: 'var(--white)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>{t.common.call}</h3>
              <a href={`tel:${site.phoneHref}`} dir="ltr" style={{ fontFamily: 'var(--display)', fontSize: '1.25rem' }}>
                {site.phone}
              </a>
              <span className="brochure-note">{site.hours[lang]}</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
