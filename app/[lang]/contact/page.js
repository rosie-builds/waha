import { getDict } from '@/lib/i18n';
import { developments, site } from '@/lib/data';
import EnquiryForm from '@/components/EnquiryForm';
import { BASE } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'تواصل معنا' : 'Contact',
    alternates: { canonical: `${BASE}/${lang}/contact/` },
  };
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1>{t.contact.title}</h1>
          <p>{t.contact.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', marginBottom: '1.25rem' }}>{t.contact.formTitle}</h2>
              <EnquiryForm lang={lang} t={t} mode="enquiry" developments={developments} />
            </div>

            <div>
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
                  <span>{t.common.call}</span>
                  <strong dir="ltr">{site.phone}</strong>
                </div>
                <div>
                  <span>{t.common.whatsapp}</span>
                  <strong dir="ltr">{site.whatsapp}</strong>
                </div>
                <div>
                  <span>{t.common.email}</span>
                  <strong dir="ltr">{site.email}</strong>
                </div>
                <div>
                  <span>{t.common.hours}</span>
                  <strong>{site.hours[lang]}</strong>
                </div>
              </div>
              <p className="form-note" style={{ marginBlockStart: '1rem' }}>
                {lang === 'ar'
                  ? 'بيانات التواصل تجريبية ولا تعمل — هذا عرض تصميمي فقط.'
                  : 'These contact details are placeholders and do not work. This is a design demo.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
