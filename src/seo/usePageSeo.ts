import { useEffect } from 'react';
import { useI18n } from '../i18n/I18nContext';

export type PublicRouteName = 'home' | 'about' | 'safety' | 'faq' | 'terms';

const SITE = 'https://tetev.am';

const ROUTE_META: Record<PublicRouteName, { title: string; description: string; breadcrumb?: string }> = {
  home: {
    title: 'Luggage Storage in Yerevan from $8 | Tetev Lockers, Nalbandyan 19',
    description:
      'Store your luggage in central Yerevan from $8. Secure smart lockers at Nalbandyan 19, 3 min from the metro. Book online, unlock with a PIN, open 09:00–23:30 daily.',
  },
  about: {
    title: 'About Tetev | Smart Luggage Lockers in Yerevan',
    description:
      'Tetev brings smart, secure luggage lockers to central Yerevan — book online, unlock with a PIN and explore the city hands-free.',
    breadcrumb: 'About',
  },
  safety: {
    title: 'Safety & Security | Tetev Luggage Lockers Yerevan',
    description:
      'Each Tetev locker is protected by a unique PIN code, with insurance up to $500 included in every booking. Learn how we keep your belongings safe.',
    breadcrumb: 'Safety',
  },
  faq: {
    title: 'Luggage Storage FAQ | Tetev Lockers Yerevan',
    description:
      'Answers about Tetev luggage lockers in Yerevan: booking, PIN access, locker sizes, prices, refunds, insurance, opening hours and how to get to Nalbandyan 19.',
    breadcrumb: 'FAQ',
  },
  terms: {
    title: 'Terms & Conditions | Tetev Luggage Lockers',
    description:
      'Terms and conditions of locker use at Tetev Lockers, Nalbandyan 19, Yerevan: opening hours, cancellation, late pickup, prohibited items, insurance and fees.',
    breadcrumb: 'Terms & Conditions',
  },
};

function setMetaTag(selector: string, attr: string, value: string): void {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const match = selector.match(/\[(\w+)="?([^\]"]+)"?\]/);
    if (match) el.setAttribute(match[1], match[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function usePageSeo(routeName: PublicRouteName): void {
  const { lang, t } = useI18n();

  useEffect(() => {
    const meta = ROUTE_META[routeName];
    const path = routeName === 'home' ? '/' : `/${routeName}`;
    const url = SITE + path;
    const translatedTitle = t(meta.title);
    const translatedDesc = t(meta.description);

    document.body.dataset.route = routeName;
    document.title = translatedTitle;

    setMetaTag('meta[name="description"]', 'content', translatedDesc);
    setMetaTag('link[rel="canonical"]', 'href', url);
    setMetaTag('meta[property="og:url"]', 'content', url);
    setMetaTag('meta[property="og:title"]', 'content', translatedTitle);
    setMetaTag('meta[property="og:description"]', 'content', translatedDesc);
    setMetaTag('meta[name="twitter:title"]', 'content', translatedTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', translatedDesc);

    const localeMap = { en: 'en_US', hy: 'hy_AM', ru: 'ru_RU' } as const;
    setMetaTag('meta[property="og:locale"]', 'content', localeMap[lang]);
    setMetaTag('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large');

    const alternates: Array<[string, string]> = [
      ['en', ''],
      ['hy', '?lang=hy'],
      ['ru', '?lang=ru'],
      ['x-default', ''],
    ];
    alternates.forEach(([hreflang, query]) => {
      setMetaTag(`link[hreflang="${hreflang}"]`, 'href', url + query);
    });
    document.querySelectorAll('link[hreflang]').forEach((el) => el.setAttribute('rel', 'alternate'));

    let ld = document.getElementById('ldCrumbs') as HTMLScriptElement | null;
    if (meta.breadcrumb) {
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.id = 'ldCrumbs';
        document.head.append(ld);
      }
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: `${SITE}/${routeName}` },
        ],
      });
    } else if (ld) {
      ld.remove();
    }
  }, [routeName, lang, t]);
}
