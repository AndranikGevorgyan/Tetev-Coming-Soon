import type { ElementType, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

interface RichTextProps {
  as?: ElementType;
  html: string;
  className?: string;
  id?: string;
  hidden?: boolean;
}

export function RichText({ as: Tag = 'span', html, className, id, hidden }: RichTextProps) {
  const { tHtml } = useI18n();
  const navigate = useNavigate();

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement).closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <Tag
      id={id}
      className={className}
      hidden={hidden}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: tHtml(html) }}
    />
  );
}
