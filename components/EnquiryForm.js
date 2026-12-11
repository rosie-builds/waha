'use client';

import { useMemo, useRef, useState } from 'react';
import { price } from '@/lib/format';

const SLOTS = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00'];

function makeRef(prefix = 'WH') {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

export default function EnquiryForm({ lang, t, mode = 'enquiry', developments = [], defaultDev = '', compact = false }) {
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    dev: defaultDev,
    unit: '',
    message: '',
    date: '',
    slot: '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const doneRef = useRef(null);

  const isVisit = mode === 'visit';

  const unitOptions = useMemo(() => {
    const source = values.dev ? developments.filter((d) => d.slug === values.dev) : developments;
    const seen = new Set();
    const out = [];
    source.forEach((d) => {
      d.unitTypes.forEach((u) => {
        const key = `${d.slug}:${u.key}`;
        if (seen.has(key)) return;
        seen.add(key);
        out.push({ key, label: `${u.name[lang]} — ${d.name[lang]}`, from: u.priceFrom });
      });
    });
    return out;
  }, [values.dev, developments, lang]);

  const set = (field) => (e) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [field]: v, ...(field === 'dev' ? { unit: '' } : null) }));
    setErrors((s) => ({ ...s, [field]: undefined }));
  };

  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = t.form.required;
    if (!/^01[0-9]{9}$/.test(values.phone.trim())) next.phone = t.form.invalidPhone;
    if (!isVisit && values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = lang === 'ar' ? 'أدخل بريدًا إلكترونيًا صحيحًا' : 'Enter a valid email address';
    }
    if (isVisit && !values.date) next.date = t.form.required;
    if (isVisit && !values.slot) next.slot = t.form.required;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = document.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    const reference = makeRef(isVisit ? 'WV' : 'WH');
    setDone({ reference, dev: values.dev, date: values.date, slot: values.slot });
    requestAnimationFrame(() => {
      if (doneRef.current) doneRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  if (done) {
    const dev = developments.find((d) => d.slug === done.dev);
    return (
      <div className="form-done" ref={doneRef}>
        <h3>{t.form.thanksTitle}</h3>
        <p>{t.form.thanksBody}</p>
        <div className="ref">
          <span>{t.form.reference}</span>
          <strong dir="ltr">{done.reference}</strong>
        </div>
        {isVisit && dev && (
          <p className="form-note">
            {dev.name[lang]}
            {' · '}
            <span dir="ltr">{done.date}</span>
            {' · '}
            <span dir="ltr">{done.slot}</span>
          </p>
        )}
        <div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setDone(null)}>
            {t.form.another}
          </button>
        </div>
        <p className="form-note">{t.form.demoNote}</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {isVisit ? (
        <>
          <div className="field-row field-row--two">
            <div className="field">
              <label htmlFor="vf-dev">{t.form.development}</label>
              <select id="vf-dev" value={values.dev} onChange={set('dev')} required>
                <option value="">{t.form.selectPlaceholder}</option>
                {developments.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="vf-date">{t.visit.dateLabel}</label>
              <input
                id="vf-date"
                type="date"
                min={today}
                value={values.date}
                onChange={set('date')}
                aria-invalid={errors.date ? 'true' : undefined}
                required
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>
          </div>
          <div className="field">
            <label>{t.visit.slotLabel}</label>
            <div className="slots" role="group" aria-label={t.visit.slotLabel}>
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="slot"
                  dir="ltr"
                  aria-pressed={values.slot === s ? 'true' : 'false'}
                  onClick={() => {
                    setValues((v) => ({ ...v, slot: s }));
                    setErrors((e) => ({ ...e, slot: undefined }));
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {errors.slot && <span className="field-error">{errors.slot}</span>}
          </div>
        </>
      ) : (
        !compact && (
          <div className="field-row field-row--two">
            <div className="field">
              <label htmlFor="ef-dev">{t.form.development}</label>
              <select id="ef-dev" value={values.dev} onChange={set('dev')}>
                <option value="">{t.form.any}</option>
                {developments.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name[lang]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ef-unit">{t.form.unitType}</label>
              <select id="ef-unit" value={values.unit} onChange={set('unit')}>
                <option value="">{t.form.any}</option>
                {unitOptions.map((u) => (
                  <option key={u.key} value={u.key}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )
      )}

      <div className="field-row field-row--two">
        <div className="field">
          <label htmlFor="ef-name">{t.form.name}</label>
          <input
            id="ef-name"
            type="text"
            autoComplete="name"
            placeholder={t.form.namePh}
            value={values.name}
            onChange={set('name')}
            aria-invalid={errors.name ? 'true' : undefined}
            required
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="ef-phone">{t.form.phone}</label>
          <input
            id="ef-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder={t.form.phonePh}
            value={values.phone}
            onChange={set('phone')}
            aria-invalid={errors.phone ? 'true' : undefined}
            required
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
      </div>

      {!isVisit && (
        <div className="field">
          <label htmlFor="ef-email">{t.form.email}</label>
          <input
            id="ef-email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={t.form.emailPh}
            value={values.email}
            onChange={set('email')}
            aria-invalid={errors.email ? 'true' : undefined}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      )}

      <div className="field">
        <label htmlFor="ef-message">{isVisit ? (lang === 'ar' ? 'ملاحظات (اختياري)' : 'Notes (optional)') : t.form.message}</label>
        <textarea
          id="ef-message"
          rows={3}
          placeholder={t.form.messagePh}
          value={values.message}
          onChange={set('message')}
        />
      </div>

      <button type="submit" className="btn btn--primary btn--wide">
        {isVisit ? t.common.bookVisit : t.form.submit}
      </button>
      <p className="form-note">{t.form.demoNote}</p>
    </form>
  );
}
