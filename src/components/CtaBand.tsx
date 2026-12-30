import { useI18n } from '../i18n/I18nContext';

export function CtaBand() {
  const { t } = useI18n();

  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-copy">
          <p className="k">
            <span className="r-def">{t('Less luggage. More Yerevan')}</span>
            <span className="r-pricing">{t('Spend less. Explore more.')}</span>
          </p>
          <h2 id="cta-title">
            <span className="r-def">{t('Explore the city freely with secure luggage storage.')}</span>
            <span className="r-pricing">
              {t('Leave your luggage with Tetev and discover Yerevan hands-free.')}
            </span>
          </h2>
        </div>
        <div className="cta-img zoom">
          <img
            className="img-faq"
            src="/assets/cta-faq.jpg"
            alt={t('Purple and yellow suitcases stored in a Tetev luggage locker')}
            width={386}
            height={446}
            loading="lazy"
            decoding="async"
          />
          <img
            className="img-home"
            src="/assets/cta-home.jpg"
            alt={t('Suitcase, backpack and duffel bag stored in a Tetev luggage locker')}
            width={386}
            height={446}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
