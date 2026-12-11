import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { getDict } from '@/lib/i18n';
import { leadership, site, stats, timeline } from '@/lib/data';
import { BASE } from '@/lib/format';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'عن واحة' : 'About Waha',
    alternates: { canonical: `${BASE}/${lang}/about/` },
  };
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h1>{t.about.title}</h1>
          <p>{t.about.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <p className="eyebrow">{t.about.storyTitle}</p>
              <div className="story" style={{ marginBlockStart: '1.25rem' }}>
                {t.about.story.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="split-media">
              <img
                src={`${BASE}/img/about-studio.webp`}
                alt={lang === 'ar' ? 'استوديو التصميم ومجسم المشروع' : 'The design studio and project model'}
                width="1600"
                height="1067"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight section--sand">
        <div className="wrap">
          <p className="eyebrow">{t.about.numbersTitle}</p>
          <div className="numbers" style={{ marginBlockStart: '1.5rem' }}>
            {stats.map((s) => (
              <div key={s.label.en}>
                <strong>
                  {s.value.toLocaleString('en-US')}
                  {s.suffix ? s.suffix[lang] : ''}
                </strong>
                <span>{s.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.about.timelineTitle}</p>
            <h2>{t.about.timelineTitle}</h2>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.year}>
                <strong>{item.year}</strong>
                <p>{item.text[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight section--sand">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t.about.leadershipTitle}</p>
            <h2>{t.about.leadershipTitle}</h2>
            <p>{t.about.leadershipSub}</p>
          </div>
          <div className="people">
            {leadership.map((p, i) => (
              <Reveal key={p.name.en} delay={i * 0.07} className="person">
                <div className="person-initials" aria-hidden="true">{p.initials[lang]}</div>
                <div>
                  <h3>{p.name[lang]}</h3>
                  <small>{p.role[lang]}</small>
                </div>
                <p>{p.bio[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <img src={`${BASE}/img/amenity-garden.webp`} alt="" aria-hidden="true" loading="lazy" />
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
