import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { RichText } from '../components/RichText';
import { FEE_SUMMARY_ROWS, TERMS_SECTIONS } from '../data/termsData';
import { useI18n } from '../i18n/I18nContext';
import { usePageSeo } from '../seo/usePageSeo';

export function TermsPage() {
  usePageSeo('terms');
  const { t } = useI18n();

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="route" data-route="terms">
      <section className="phero" aria-labelledby="tc-h1">
        <div className="hero-bg" aria-hidden="true">
          <div className="liquid">
            <div className="base" />
            <div className="base b2" />
            <div className="base b3" />
          </div>
        </div>
        <div className="phero-in">
          <nav className="crumbs" aria-label={t('Breadcrumb')}>
            <Link to="/">{t('Home')}</Link>
            <span>/</span>
            <span aria-current="page">{t('Terms & Conditions')}</span>
          </nav>
          <h1 id="tc-h1">{t('Terms & Conditions')}</h1>
          <p className="phero-sub">
            {t('Terms and Conditions of Locker Use · Version 1.0 · December 2026')}
          </p>
        </div>
      </section>

      <div className="wrap tgrid">
        <nav className="ttoc" aria-label={t('Sections')}>
          <p className="klbl">{t('Contents')}</p>
          <ol>
            {TERMS_SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`} onClick={(e) => scrollToSection(e, sec.id)}>
                  {t(sec.tocLabel)}
                </a>
              </li>
            ))}
            <li>
              <a href="#tfees" onClick={(e) => scrollToSection(e, 'tfees')}>
                {t('Fee summary')}
              </a>
            </li>
          </ol>
        </nav>

        <article className="tbody">
          {TERMS_SECTIONS.map((sec) => (
            <section key={sec.id} className="tsec" id={sec.id}>
              <h2>{t(sec.heading)}</h2>
              {sec.leadParagraphs?.map((p) => (
                <p key={p}>{t(p)}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{t(b)}</li>
                  ))}
                </ul>
              )}
              {sec.trailingParagraphs?.map((p) => (
                <p key={p}>{t(p)}</p>
              ))}
              {sec.trailingHtml?.map((html) => (
                <RichText key={html} as="p" html={html} />
              ))}
            </section>
          ))}

          <section className="tsec" id="tfees">
            <h2>{t('Fee summary')}</h2>
            <table className="tfee">
              <thead>
                <tr>
                  <th scope="col">{t('Item')}</th>
                  <th scope="col">{t('Fee')}</th>
                </tr>
              </thead>
              <tbody>
                {FEE_SUMMARY_ROWS.map((row) => (
                  <tr key={row.item}>
                    <td>{t(row.item)}</td>
                    <td>{t(row.fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </article>
      </div>
    </main>
  );
}
