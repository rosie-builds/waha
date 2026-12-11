export default function Brand({ lang, className = '' }) {
  return (
    <span className={`brand ${className}`}>
      <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M11 29V19a9 9 0 0 1 18 0v10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M17 29V20.5a3 3 0 0 1 6 0V29" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 33h24" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="brand-text">
        <strong>{lang === 'ar' ? 'واحة' : 'WAHA'}</strong>
        <span>{lang === 'ar' ? 'تطوير عقاري' : 'Developments'}</span>
      </span>
    </span>
  );
}
