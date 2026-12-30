import { Link } from 'react-router-dom';
import { RichText } from '../components/RichText';
import { useI18n } from '../i18n/I18nContext';
import { usePageSeo } from '../seo/usePageSeo';

export function AboutPage() {
  usePageSeo('about');
  const { t } = useI18n();

  return (
    <main className="route" data-route="about">
      <section className="phero tall" aria-labelledby="about-h1">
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
            <span aria-current="page">{t('About')}</span>
          </nav>
          <h1 id="about-h1">
            {t('Yerevan’s Smartest Storage Solution for Travelers, Commuters, and Shoppers')}
          </h1>
          <p className="phero-sub">
            {t(
              'Initially inspired by travelers for travelers navigating the urban landscape, Tetev was created to bring you a secure, flexible alternative to traditional behind-the-counter luggage storage.',
            )}
          </p>
        </div>
      </section>

      <div className="wrap about">
        <RichText
          as="p"
          className="ab-intro"
          html="We understand that not everyone feels comfortable leaving their personal belongings exposed on a shop floor or in a back room. That’s why we developed an intelligent solution using <b>smart technology lockers</b> that put you in total control while you explore the city. Always know where your stuff is!"
        />

        <div className="ab-row">
          <div className="media ab-media zoom">
            <img
              src="/assets/about-travel-light.jpg"
              alt={t('Traveller opening a Tetev smart locker with her suitcase and backpack inside')}
              width={427}
              height={473}
            />
          </div>
          <div className="ab-copy">
            <h2>{t('Travel Light, Experience More')}</h2>
            <p>
              {t(
                'Checking out of your hotel early or arriving before check-in? Spending the day shopping or exploring Yerevan? Tetev offers secure lockers in three different sizes, giving you the freedom to enjoy your day without carrying your bags around.',
              )}
            </p>
          </div>
        </div>

        <div className="ab-row rev">
          <div className="ab-copy">
            <RichText as="h2" html="Your Personal Space <br>in Yerevan" />
            <p>
              {t(
                'Discover Yerevan at your own pace while keeping your belongings safe in the heart of the city. Simply book online, unlock your locker with a personal PIN code, and enjoy the freedom to come and go throughout your booking.',
              )}
            </p>
          </div>
          <div className="media ab-media zoom">
            <img
              src="/assets/about-personal-space.jpg"
              alt={t('Traveller storing two suitcases in a Tetev locker at Nalbandyan 19')}
              width={427}
              height={473}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
