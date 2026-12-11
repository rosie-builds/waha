'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import DevelopmentCard from './DevelopmentCard';

const RANGES = {
  'under-7': (p) => p < 7000000,
  '7-10': (p) => p >= 7000000 && p < 10000000,
  '10-15': (p) => p >= 10000000 && p < 15000000,
  '15-plus': (p) => p >= 15000000,
};

export default function DevelopmentsFilter({ items, lang, t }) {
  const [city, setCity] = useState('all');
  const [type, setType] = useState('all');
  const [delivery, setDelivery] = useState('all');
  const [range, setRange] = useState('all');

  const years = useMemo(() => Array.from(new Set(items.map((i) => i.delivery))).sort(), [items]);

  const filtered = useMemo(
    () =>
      items.filter((i) => {
        if (city !== 'all' && i.city !== city) return false;
        if (type !== 'all' && i.type !== type) return false;
        if (delivery !== 'all' && String(i.delivery) !== delivery) return false;
        if (range !== 'all' && !RANGES[range](i.priceFrom)) return false;
        return true;
      }),
    [items, city, type, delivery, range]
  );

  const reset = () => {
    setCity('all');
    setType('all');
    setDelivery('all');
    setRange('all');
  };

  const dirty = city !== 'all' || type !== 'all' || delivery !== 'all' || range !== 'all';

  const cityOptions = [
    { value: 'all', label: t.common.all },
    { value: 'new-cairo', label: lang === 'ar' ? 'القاهرة الجديدة' : 'New Cairo' },
    { value: 'sheikh-zayed', label: lang === 'ar' ? 'الشيخ زايد' : 'Sheikh Zayed' },
  ];

  const typeOptions = [
    { value: 'all', label: t.common.all },
    { value: 'compound', label: lang === 'ar' ? 'كمبوند' : 'Gated community' },
    { value: 'towers', label: lang === 'ar' ? 'أبراج سكنية' : 'Residential towers' },
    { value: 'mixed-use', label: lang === 'ar' ? 'مشروع مختلط' : 'Mixed-use' },
  ];

  return (
    <>
      <div className="filters">
        <div className="filter-field">
          <label htmlFor="f-city">{t.devIndex.filterCity}</label>
          <select id="f-city" value={city} onChange={(e) => setCity(e.target.value)}>
            {cityOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="f-type">{t.devIndex.filterType}</label>
          <select id="f-type" value={type} onChange={(e) => setType(e.target.value)}>
            {typeOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="f-delivery">{t.devIndex.filterDelivery}</label>
          <select id="f-delivery" value={delivery} onChange={(e) => setDelivery(e.target.value)}>
            <option value="all">{t.common.all}</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="f-price">{t.devIndex.filterPrice}</label>
          <select id="f-price" value={range} onChange={(e) => setRange(e.target.value)}>
            <option value="all">{t.common.all}</option>
            <option value="under-7">{t.devIndex.priceRanges['under-7']}</option>
            <option value="7-10">{t.devIndex.priceRanges['7-10']}</option>
            <option value="10-15">{t.devIndex.priceRanges['10-15']}</option>
            <option value="15-plus">{t.devIndex.priceRanges['15-plus']}</option>
          </select>
        </div>
        <div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset} disabled={!dirty}>
            {t.common.reset}
          </button>
        </div>
      </div>

      <div className="results-bar">
        <p className="results-count">
          <strong>{filtered.length}</strong> {t.common.results}
          {filtered.length !== items.length ? (lang === 'ar' ? ` من ${items.length}` : ` of ${items.length}`) : ''}
        </p>
        <Link className="link-arrow" href={`/${lang}/units`}>
          {t.common.seeUnits}
        </Link>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>{t.devIndex.empty}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset} style={{ marginBlockStart: '1rem' }}>
            {t.common.reset}
          </button>
        </div>
      ) : (
        <div className="dev-grid">
          {filtered.map((dev) => (
            <DevelopmentCard key={dev.slug} dev={dev} lang={lang} t={t} />
          ))}
        </div>
      )}
    </>
  );
}
