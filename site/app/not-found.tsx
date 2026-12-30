import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { notFound as copy } from '@/content/meta';
import s from './not-found.module.css';

export const metadata: Metadata = copy.meta;

export default function NotFound() {
  return (
    <div className="frame page-top section">
      <h1 className={['t-page-title', s.title].join(' ')}>{copy.title}</h1>
      <p className={['t-lead', 'ink-2', s.lead].join(' ')}>{copy.lead}</p>
      <div className={s.actions}>
        <Button href={copy.primary.href}>{copy.primary.label}</Button>
        <Button href={copy.secondary.href} variant="outline">
          {copy.secondary.label}
        </Button>
      </div>
    </div>
  );
}
