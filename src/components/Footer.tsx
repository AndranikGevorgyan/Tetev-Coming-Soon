import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { SocialIcons, TetevLogoSvg } from './Icons';
import { RichText } from './RichText';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="foot-top">
        <div className="foot-brand">
          <Link to="/" aria-label={t('Tetev Lockers home')} style={{ display: 'inline-block' }}>
            <TetevLogoSvg />
          </Link>
          <RichText
            as="p"
            html="Secure luggage storage in the heart of Yerevan.<br>Leave your bags with us and explore the city hands-free!"
          />
          <SocialIcons />
        </div>

        <div className="foot-cols">
          <div className="foot-col c1">
            <p className="fh">{t('Contact')}</p>
            <address>
              <ul>
                <li>
                  <a href="mailto:info@tetev.am">info@tetev.am</a>
                </li>
              </ul>
            </address>
          </div>
          <div className="foot-col c2">
            <p className="fh">{t('Pages')}</p>
            <ul>
              <li>
                <Link to="/about">{t('About')}</Link>
              </li>
              <li>
                <Link to="/safety">{t('Safety')}</Link>
              </li>
              <li>
                <Link to="/faq">{t('FAQ')}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <span className="copy">{t('© 2026 Tetev Lockers. All rights reserved.')}</span>
      </div>
    </footer>
  );
}
