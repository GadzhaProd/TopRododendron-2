// The head of both checkout pages: the breadcrumb and the H1; the empty cart (and the confirmation page without an
// order) speaks here too. Mockup: section.bs-head.
import { head as copy } from '@/content/pages/bestellen';
import { Breadcrumb } from '../Breadcrumb';
import { Button } from '../Button';
import s from './Checkout.module.css';

export function Head({ title, crumb = false, say }: { title: string; crumb?: boolean; say?: string }) {
  return (
    <section id="bs-head" className={s.head} aria-labelledby="h-bs">
      <div className="frame">
        {crumb ? <Breadcrumb className={s.crumb} trail={[...copy.trail]} current={copy.crumb} /> : null}
        <h1 id="h-bs" className={['t-page-title', s.h1].join(' ')}>
          {title}
        </h1>
        {say ? (
          <div className={s.say}>
            <p className="t-lead">{say}</p>
            <Button href={copy.emptyCta.href} className={s.sayButton}>
              {copy.emptyCta.label}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
