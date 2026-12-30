import { useState } from 'react';
import type { FaqItem } from '../data/faqData';
import { useI18n } from '../i18n/I18nContext';
import { PlusIcon } from './Icons';

interface FaqAccordionProps {
  items: FaqItem[];
  singleOpen?: boolean;
  forceOpen?: boolean;
}

export function FaqAccordion({ items, singleOpen = false, forceOpen = false }: FaqAccordionProps) {
  const { t } = useI18n();
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(singleOpen ? [] : prev);
      if (prev.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div className="qa-list">
      {items.map((item, idx) => {
        const isOpen = forceOpen || openIndices.has(idx);
        return (
          <div key={item.q} className={isOpen ? 'qa open' : 'qa'}>
            <h3 className="q">
              <button type="button" aria-expanded={isOpen} onClick={() => toggle(idx)}>
                {t(item.q)}
                <PlusIcon />
              </button>
            </h3>
            <div className="ans">
              <div>{t(item.a)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
