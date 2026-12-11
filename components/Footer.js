import Link from 'next/link';
import Brand from './Brand';
import { site } from '@/lib/data';

export default function Footer({ lang, t }) {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand lang={lang} />
            <p className="footer-about">{t.footer.about}</p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.links}</h4>
            <ul>
              <li><Link href={`/${lang}/developments`}>{t.nav.developments}</Link></li>
              <li><Link href={`/${lang}/units`}>{t.nav.units}</Link></li>
              <li><Link href={`/${lang}/about`}>{t.nav.about}</Link></li>
              <li><Link href={`/${lang}/visit`}>{t.nav.visit}</Link></li>
              <li><Link href={`/${lang}/contact`}>{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.contactTitle}</h4>
            <div className="footer-contact">
              <div>
                <span>{t.common.call}</span>
                <a href={`tel:${site.phoneHref}`} dir="ltr">{site.phone}</a>
              </div>
              <div>
                <span>{t.common.email}</span>
                <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
              </div>
              <div>
                <span>{t.common.address}</span>
                {site.hq[lang]}
              </div>
              <div>
                <span>{t.common.hours}</span>
                {site.hours[lang]}
              </div>
            </div>
          </div>
        </div>

        <p className="footer-demo">{t.footer.demoNotice}</p>

        <div className="footer-bottom">
          <span>© {year} {t.footer.rights}</span>
          <span>{t.footer.builtNote}</span>
        </div>
      </div>
    </footer>
  );
}
