import { Link } from 'react-router-dom';
import { RichText } from '../components/RichText';
import { useI18n } from '../i18n/I18nContext';
import { usePageSeo } from '../seo/usePageSeo';

export function SafetyPage() {
  usePageSeo('safety');
  const { t } = useI18n();

  return (
    <main className="route" data-route="safety">
      <section className="phero" aria-labelledby="sf-h1">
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
            <span aria-current="page">{t('Safety')}</span>
          </nav>
          <h1 id="sf-h1">{t('Your belongings, safe with Tetev.')}</h1>
        </div>
      </section>

      <section className="wrap sfx" aria-label={t('Safety at Tetev')}>
        <p>
          {t(
            'At Tetev, we believe that exploring should be effortless. Our self-service lockers give you the freedom to store your luggage securely and enjoy your day without carrying extra weight.',
          )}
        </p>
        <p>
          {t(
            'Each locker is protected by a unique PIN code, giving you private access to your belongings throughout your booking.',
          )}
        </p>
        <p>
          {t(
            'For extra peace of mind, insurance coverage of up to $500 is included in the booking price, subject to the insurance terms.',
          )}
        </p>
        <p>
          {t(
            'Although our lockers are designed for secure storage, we recommend keeping passports, cash, jewellery and other valuable items with you.',
          )}
        </p>
        <RichText
          as="p"
          html='For more information, please refer to our <a href="/terms">Terms &amp; Conditions</a>.'
        />
      </section>
    </main>
  );
}
