import Link from 'next/link';
import Reveal from '@/components/Reveal';
import DevelopmentCard from '@/components/DevelopmentCard';
import AmenityIcon from '@/components/AmenityIcon';
import { ParallaxImage, StatNumber } from '@/components/Counters';
import { getDict } from '@/lib/i18n';
import { amenities, developments, site, stats, testimonials, whyBuy } from '@/lib/data';
import { BASE, monthly, price, priceShort } from '@/lib/format';

const homePlans = [
  { down: 5, years: 8 },
  { down: 10, years: 7 },
  { down: 20, years: 6 },
];

export default async function HomePage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const featured = developments.slice(0, 3);
  const samplePrice = 8900000;

  return (
    <>
      <section className="hero">
        <ParallaxImage src={`${BASE}/img/hero-community.webp`} alt={lang === 'ar' ? 'مجتمع واحة جاردنز عند الغروب' : 'Waha Gardens at golden hour'} priority />
        <div className="hero-inner wrap">
          <p className="hero-eyebrow">{t.home.heroEyebrow}</p>
          <h1>{t.home.heroTitle}</h1>
          <p className="hero-sub">{t.home.heroSub}</p>
          <div className="hero-actions">
            <Link className="btn btn--primary" href={`/${lang}/developments`}>
              {t.home.heroCta1}
            </Link>
            <Link className="btn btn--outline-light" href={`/${lang}/visit`}>
              {t.home.heroCta2}
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <StatNumber
                key={s.label.en}
                value={s.value}
                suffix={s.suffix ? s.suffix[lang] : ''}
                label={s.label[lang]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">{t.home.featuredEyebrow}</p>
              <h2 style={{ marginBlockStart: '0.85rem' }}>{t.home.featuredTitle}</h2>
            </div>
            <div>
              <p>{t.home.featuredSub}</p>
              <Link className="link-arrow" href={`/${lang}/developments`} style={{ marginBlockStart: '1.1rem' }}>
                {t.nav.developments}
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
                  <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="dev-grid dev-grid--three">
            {featured.map((dev, i) => (
              <Reveal key={dev.slug} delay={i * 0.08}>
                <DevelopmentCard dev={dev} lang={lang} t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.home.whyEyebrow}</p>
            <h2>{t.home.whyTitle}</h2>
            <p>{t.home.whySub}</p>
          </div>
          <div className="why-grid">
            {whyBuy.map((item, i) => (
              <Reveal key={item.num} delay={i * 0.05} className="why-item">
                <span className="why-num">{item.num}</span>
                <h3>{item.title[lang]}</h3>
                <p>{item.body[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <div className="split-media">
              <img
                src={`${BASE}/img/masterplan.webp`}
                alt={lang === 'ar' ? 'المخطط العام لواحة جاردنز' : 'Master plan of Waha Gardens'}
                width="1448"
                height="1086"
                loading="lazy"
              />
            </div>
            <div className="split-body">
              <p className="eyebrow">{t.home.masterEyebrow}</p>
              <h2>{t.home.masterTitle}</h2>
              <p>{t.home.masterBody}</p>
              <Link className="link-arrow" href={`/${lang}/developments/waha-gardens`}>
                {t.home.masterCta}
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
                  <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight section--sand">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">{t.home.amenitiesEyebrow}</p>
              <h2 style={{ marginBlockStart: '0.85rem' }}>{t.home.amenitiesTitle}</h2>
            </div>
            <p>{t.home.amenitiesSub}</p>
          </div>
          <Reveal>
            <div className="amenity-grid">
              {amenities.map((a) => (
                <div className="amenity" key={a.key}>
                  <AmenityIcon name={a.icon} />
                  <span>{a[lang]}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow" style={{ color: 'var(--bronze)' }}>{t.home.plansEyebrow}</p>
              <h2 style={{ marginBlockStart: '0.85rem' }}>{t.home.plansTitle}</h2>
            </div>
            <div>
              <p style={{ color: 'rgba(251,247,241,0.72)' }}>{t.home.plansBody}</p>
            </div>
          </div>

          <div className="plan-grid">
            {homePlans.map((p, i) => (
              <Reveal key={p.down} delay={i * 0.07} className="plan">
                <small>{t.common.down}</small>
                <strong>{p.down}%</strong>
                <p>
                  {t.common.years}: {p.years}
                  {' · '}
                  {t.common.monthly}: {price(monthly(samplePrice, p.down, p.years), lang)}
                </p>
                <div className="plan-note">
                  {t.home.planSample} · {priceShort(samplePrice, lang)}
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginBlockStart: '2.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link className="btn btn--light" href={`/${lang}/units`}>
              {t.home.plansCta}
            </Link>
            <Link className="btn btn--outline-light" href={`/${lang}/visit`}>
              {t.common.bookVisit}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.home.testimonialEyebrow}</p>
            <h2>{t.home.testimonialTitle}</h2>
          </div>
          <div className="quote-grid">
            {testimonials.map((q, i) => (
              <Reveal key={q.name.en} delay={i * 0.07} className="quote">
                <blockquote>«{q.quote[lang]}»</blockquote>
                <footer>
                  <strong>{q.name[lang]}</strong>
                  <span>{q.role[lang]}</span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <img src={`${BASE}/img/interior-living.webp`} alt="" aria-hidden="true" loading="lazy" />
        <div className="wrap cta-inner">
          <h2>{t.home.ctaTitle}</h2>
          <p>{t.home.ctaBody}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link className="btn btn--primary" href={`/${lang}/visit`}>
              {t.home.ctaButton}
            </Link>
            <a className="btn btn--outline-light" href={`tel:${site.phoneHref}`} dir="ltr">
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
