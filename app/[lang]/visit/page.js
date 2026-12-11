import { getDict } from '@/lib/i18n';
import { developments, site } from '@/lib/data';
import EnquiryForm from '@/components/EnquiryForm';
import { BASE } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'احجز زيارة' : 'Book a visit',
    alternates: { canonical: `${BASE}/${lang}/visit/` },
  };
}

export default async function VisitPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{t.visit.eyebrow}</p>
          <h1>{t.visit.title}</h1>
          <p>{t.visit.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', marginBottom: '1.25rem' }}>{t.visit.formTitle}</h2>
              <EnquiryForm lang={lang} t={t} mode="visit" developments={developments} />
            </div>

            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', marginBottom: '1.25rem' }}>{t.visit.officeTitle}</h2>
              <div className="distance-list">
                <div>
                  <span>
                    <strong style={{ display: 'block', color: 'var(--ink)', fontFamily: 'var(--body)', fontSize: '0.86rem' }}>
                      {t.contact.hqTitle}
                    </strong>
                    {site.hq[lang]}
                  </span>
                </div>
                <div>
                  <span>
                    <strong style={{ display: 'block', color: 'var(--ink)', fontFamily: 'var(--body)', fontSize: '0.86rem' }}>
                      {t.contact.westTitle}
                    </strong>
                    {site.west[lang]}
                  </span>
                </div>
                <div>
                  <span>{t.common.hours}</span>
                  <strong>{site.hours[lang]}</strong>
                </div>
                <div>
                  <span>{t.common.call}</span>
                  <strong dir="ltr">{site.phone}</strong>
                </div>
              </div>
              <p className="form-note" style={{ marginBlockStart: '1rem' }}>
                {t.visit.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
