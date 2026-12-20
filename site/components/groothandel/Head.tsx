// The head: breadcrumb, H1, the nursery's lorry, the line and the one action.
import Image from 'next/image';
import { formId, head as copy } from '@/content/pages/groothandel';
import { Breadcrumb } from '../Breadcrumb';
import { Button } from '../Button';
import s from './Head.module.css';

export function Head() {
  return (
    <section className={['frame', s.head].join(' ')} aria-labelledby="h-gh">
      <Breadcrumb current={copy.crumb} className={s.crumb} />
      <h1 id="h-gh" className={['t-display', s.title].join(' ')}>
        <span>{copy.title[0]}</span> <span>{copy.title[1]}</span>
      </h1>
      <figure className={s.photo}>
        <Image
          src={copy.photo.src}
          alt={copy.photo.alt}
          fill
          priority
          sizes="(min-width: 1600px) 1325px, 92vw"
        />
      </figure>
      <p className={['t-lead', s.lead].join(' ')}>
        {copy.lead.before}
        <span className="nowrap">{copy.lead.keep}</span>
        {copy.lead.after}
      </p>
      {/* the phone bar shows once this has left the screen */}
      <div className={s.cta} data-gh-cta>
        <Button href={`#${formId}`} className={s.button}>
          {copy.cta}
        </Button>
      </div>
    </section>
  );
}
