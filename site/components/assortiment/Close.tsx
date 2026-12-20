// The closing step: two next steps side by side, each action under its own heading (owner, 29 Nov): the calculator
// for a hedge or a group, and the wholesale page with a quiet text link.
import Link from 'next/link';
import { close as copy } from '@/content/pages/assortiment';
import { Button } from '../Button';
import { ArrowRightIcon } from '../icons';
import s from './Close.module.css';

export function Close() {
  const { hedge, trade } = copy;
  return (
    <section id="verder" className={s.close} aria-label={copy.label}>
      <div className={['frame', s.in].join(' ')}>
        <div className={s.step}>
          <h2 className="t-subhead">{hedge.title}</h2>
          <p className={['t-lead', 'ink-2', s.text].join(' ')}>{hedge.text}</p>
          <div className={s.action}>
            <Button href={hedge.cta.href} className={s.pill}>
              {hedge.cta.label}
            </Button>
          </div>
        </div>
        <div className={s.step}>
          <h2 className="t-subhead">{trade.title}</h2>
          <p className={['t-lead', 'ink-2', s.text].join(' ')}>{trade.text}</p>
          <div className={s.action}>
            <Link className={s.go} href={trade.cta.href}>
              <span>{trade.cta.label}</span>
              <ArrowRightIcon className={s.arrow} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
