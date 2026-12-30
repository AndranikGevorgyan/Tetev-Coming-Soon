import { Link } from 'react-router-dom';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroSuitcase3D } from '../components/HeroSuitcase3D';
import { BestValueRibbon, RingIcon, SafeBadgeIcon } from '../components/Icons';
import { RichText } from '../components/RichText';
import { HOME_FAQ_ITEMS } from '../data/faqData';
import { HOME_FEATURES, HOME_STEPS, LOCKER_CARDS, WALKING_TIMES } from '../data/homeData';
import { useI18n } from '../i18n/I18nContext';
import { usePageSeo } from '../seo/usePageSeo';

export function HomePage() {
  usePageSeo('home');
  const { t } = useI18n();

  return (
    <main id="main" className="route" data-route="home">
      <HeroSuitcase3D />

      <section className="hero" id="book" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <div className="liquid">
            <div className="base" />
            <div className="base b2" />
            <div className="base b3" />
          </div>
        </div>
        <div className="hero-map" aria-hidden="true">
          <img src="/assets/hero-map.png" alt="" width={625} height={550} />
        </div>
        <div className="hero-inner">
          <RichText
            as="h1"
            id="hero-title"
            html='Store Your Luggage. <br>Explore Yerevan <span class="nowrap">Hands-Free</span>'
          />
          <p className="lead">
            {t(
              'Smart and secure luggage lockers near Yerevan’s top attractions. Book easily, enjoy transparent pricing, and explore the city worry-free.',
            )}
          </p>
          <p className="soon">{t('Coming soon…')}</p>
        </div>

        <div className="badges">
          <div className="pill safe">
            <SafeBadgeIcon />
            {t('Safest Solution in the market')}
          </div>
          <span className="note">{t('24/7 Video surveillance')}</span>
        </div>
      </section>

      <section className="steps" id="services" aria-labelledby="steps-title">
        <h2 className="sec" id="steps-title">
          {t('4 Simple Steps to Secure Lockers')}
        </h2>
        <div className="steps-grid">
          {HOME_STEPS.map((step) => (
            <div key={step.num} className="step">
              <div className="step-head">
                <RingIcon kind={step.icon} />
                <span className="step-num">{t(step.num)}</span>
              </div>
              <RichText as="h3" html={step.titleHtml} />
              <p>{t(step.body)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band-wrap" id="pricing" aria-labelledby="pricing-title">
        <div className="photo zoom">
          <img
            src="/assets/locker-showcase.jpg"
            alt={t('Traveller storing a purple suitcase in a Tetev smart locker in Yerevan')}
            width={809}
            height={456}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="band">
          <p className="script">
            {t('Our lockers stand out for being the cleanest and best kept on the market.')}
          </p>
          <h2 className="sec" id="pricing-title">
            {t('Keep Your Items in Locker')}
          </h2>
          <p className="sub">{t('At Tetev lockers you rent the entire locker. Don’t pay per bag.')}</p>
          <div className="cards">
            {LOCKER_CARDS.map((card) => (
              <article key={card.id} className="card">
                {card.bestValue && (
                  <span className="best">
                    <BestValueRibbon />
                    <b>{t('Best Value')}</b>
                  </span>
                )}
                <h3>{t(card.name)}</h3>
                <p className="fits">{t(card.fits)}</p>
                <div className="lug" role="img" aria-label={t(card.lugAriaLabel)}>
                  {card.icons.map((ic, idx) => (
                    <i key={`${card.id}-${idx}`} className={`li ${ic}`} />
                  ))}
                </div>
                <span className="chip">{t(card.dimensions)}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap features" aria-labelledby="features-title">
        <div>
          <h2 className="sec" id="features-title">
            {t('Flexible, affordable, lockable bag storage in Yerevan')}
          </h2>
          <div className="feat-list">
            {HOME_FEATURES.map((feat) => (
              <div key={feat.title} className="feat">
                <RingIcon kind={feat.icon} />
                <div>
                  <h3>{t(feat.title)}</h3>
                  <p>{t(feat.body)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="media feat-media zoom">
          <img
            src="/assets/feature-large-locker.jpg"
            alt={t('Traveller placing a suitcase into a large Tetev locker')}
            width={427}
            height={473}
            loading="lazy"
            decoding="async"
          />
          <span className="tag-lg">{t('Large Locker')}</span>
        </div>
      </section>

      <section className="wrap location" id="bookings" aria-labelledby="loc-title">
        <div className="media loc-media zoom">
          <img
            src="/assets/location-nalbandyan.jpg"
            alt={t('Backpack stored in a Tetev locker at Nalbandyan 19, Yerevan')}
            width={427}
            height={473}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="loc">
          <h2 id="loc-title">
            <span className="loc-chip">{t('Our location at')}</span>{' '}
            <span className="loc-name">{t('Nalbandyan 19')}</span>
          </h2>
          <address className="addr">
            {t('19 Nalbandyan St, Yerevan 0010')}
            <br />
            {t('Entrance from the yard, 2nd entrance, second floor, left door.')}
            <br />
            {t('Working hours:')} <time dateTime="09:00">09:00</time> –{' '}
            <time dateTime="23:30">23:30</time>
            {t(', every day')}
          </address>
          <div className="times">
            {WALKING_TIMES.map((html) => (
              <RichText key={html} as="div" html={html} />
            ))}
          </div>
        </div>
      </section>

      <section className="wrap faq" id="faq" aria-labelledby="faq-title">
        <div>
          <p className="kicker">{t('FAQ')}</p>
          <h2 className="sec" id="faq-title">
            {t('Good to Know')}
          </h2>
          <RichText
            as="p"
            className="help"
            html="Still need help? Call us at <b>+374 94 599 000</b>, chat with us on WhatsApp, or email us at <b>support@tetev.am</b>. We're happy to help!"
          />
          <Link className="faq-all" to="/faq">
            {t('See all questions')} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <FaqAccordion items={HOME_FAQ_ITEMS} singleOpen />
      </section>
    </main>
  );
}
