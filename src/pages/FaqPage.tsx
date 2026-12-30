import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaqAccordion } from '../components/FaqAccordion';
import { SearchIcon } from '../components/Icons';
import { RichText } from '../components/RichText';
import { FAQ_CATEGORIES } from '../data/faqData';
import { useI18n } from '../i18n/I18nContext';
import { usePageSeo } from '../seo/usePageSeo';

export function FaqPage() {
  usePageSeo('faq');
  const { t } = useI18n();
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const barRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');

  const activeCat = FAQ_CATEGORIES.some((c) => c.id === category) ? category! : 'all';

  const selectCategory = (catId: string) => {
    navigate(catId === 'all' ? '/faq' : `/faq/${catId}`, { replace: true });
    barRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    return FAQ_CATEGORIES.map((cat) => {
      const items = cat.items.filter((item) => {
        if (!term) return true;
        const haystack = `${item.q} ${item.a} ${t(item.q)} ${t(item.a)}`.toLowerCase();
        return haystack.includes(term);
      });
      return { ...cat, items };
    }).filter((cat) => (activeCat === 'all' || cat.id === activeCat) && cat.items.length > 0);
  }, [activeCat, query, t]);

  const searching = query.trim().length > 0;

  return (
    <main className="route" data-route="faq">
      <section className="phero" aria-labelledby="faq-h1">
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
            <span aria-current="page">{t('FAQ')}</span>
          </nav>
          <h1 id="faq-h1">{t('Frequently Asked Questions')}</h1>
          <label className="fsearch">
            <SearchIcon />
            <input
              id="fq"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search questions')}
              aria-label={t('Search questions')}
            />
          </label>
        </div>
      </section>

      <div className="fwrap">
        <div className="fbar" id="fbar" ref={barRef}>
          <div className="ftabs" role="toolbar" aria-label={t('FAQ categories')}>
            <button
              type="button"
              className={activeCat === 'all' ? 'ftab on' : 'ftab'}
              aria-pressed={activeCat === 'all'}
              onClick={() => selectCategory('all')}
            >
              {t('All Questions')}
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={activeCat === cat.id ? 'ftab on' : 'ftab'}
                aria-pressed={activeCat === cat.id}
                onClick={() => selectCategory(cat.id)}
              >
                {t(cat.tabLabel)}
              </button>
            ))}
          </div>
        </div>

        {filteredCategories.map((cat) => (
          <section
            key={cat.id}
            className="fcat"
            id={`faq-${cat.id}`}
            data-cat={cat.id}
            aria-labelledby={`t-${cat.id}`}
          >
            <h2 id={`t-${cat.id}`}>{t(cat.heading)}</h2>
            <FaqAccordion items={cat.items} forceOpen={searching} />
          </section>
        ))}

        {filteredCategories.length === 0 && (
          <RichText
            as="p"
            className="fempty"
            id="fempty"
            html='No questions match your search. Try another word or <a href="mailto:support@tetev.am">contact us</a>.'
          />
        )}

        <div className="fhelp">
          <div>
            <h2>{t('Still have questions?')}</h2>
            <p>{t('Our team is available 24/7 — we’re happy to help.')}</p>
          </div>
          <div className="fhelp-act">
            <a className="btn btn-line" href="tel:+37494599000">
              {t('Call +374 94 599 000')}
            </a>
            <a className="btn btn-line" href="mailto:support@tetev.am">
              {t('Email support')}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
