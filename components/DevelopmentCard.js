import Link from 'next/link';
import { BASE, priceShort } from '@/lib/format';
import { cityLabel, typeLabel } from '@/lib/data';

export default function DevelopmentCard({ dev, lang, t, priority = false }) {
  return (
    <article className="dev-card">
      <Link href={`/${lang}/developments/${dev.slug}`} className="dev-card-media" aria-label={dev.name[lang]}>
        <img
          src={`${BASE}${dev.hero}`}
          alt={`${dev.name[lang]} — ${dev.district[lang]}`}
          width="800"
          height="600"
          loading={priority ? 'eager' : 'lazy'}
        />
        <span className="dev-tag">{typeLabel[dev.type][lang]}</span>
      </Link>
      <div className="dev-card-body">
        <div className="dev-meta">
          <span>{cityLabel[dev.city][lang]}</span>
          <span className="dot" />
          <span>{dev.district[lang]}</span>
        </div>
        <h3>
          <Link href={`/${lang}/developments/${dev.slug}`}>{dev.name[lang]}</Link>
        </h3>
        <p>{dev.short[lang]}</p>
        <div className="dev-card-foot">
          <div className="dev-price">
            <small>{t.common.from}</small>
            <strong>{priceShort(dev.priceFrom, lang)}</strong>
          </div>
          <div className="dev-price">
            <small>{t.common.delivery}</small>
            <strong>{dev.delivery}</strong>
          </div>
        </div>
      </div>
    </article>
  );
}
