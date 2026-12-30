// The Gert card (#kweker, "Подпись"): the guarantee and the contact block in one. One light card; from 861 px the
// portrait stands beside the words, on the phone the words come first and the grower's bust closes the card.

import Link from 'next/link';
import { getImageProps } from 'next/image';
import { founder as copy } from '@/content/pages/home';
import { phone } from '@/content/site';
import { nbsp } from '@/lib/format';
import s from './Founder.module.css';

export function Founder() {
  const { wide, phone: bust, alt } = copy.portrait;
  // two crops of the portrait: the browser takes one by the same breakpoint as the layout
  const {
    props: { srcSet: wideSet, sizes: wideSizes },
  } = getImageProps({ src: wide.src, width: wide.width, height: wide.height, alt, sizes: '(min-width: 1100px) 900px, 75vw' });
  const { props: bustImg } = getImageProps({ src: bust.src, width: bust.width, height: bust.height, alt, sizes: '(min-width: 560px) 520px, 100vw' });
  const sign = copy.signature;

  return (
    <section id="kweker" className={s.founder} aria-labelledby="h-kweker">
      <div className={['frame', s.in].join(' ')}>
        <h2 id="h-kweker" className={['t-headline', s.head].join(' ')}>
          <span>{copy.title[0]} </span>
          <span>{copy.title[1]}</span>
        </h2>
        <div className={s.card}>
          <figure className={s.figure}>
            <div className={s.photo}>
              <picture>
                <source media="(min-width: 53.8125em)" srcSet={wideSet} sizes={wideSizes} width={wide.width} height={wide.height} />
                <img {...bustImg} alt={alt} />
              </picture>
            </div>
          </figure>
          <div className={s.panel}>
            <div className={s.lead}>
              <p className="t-lead">
                <b className={['t-figure', s.strong].join(' ')}>{copy.ask}</b>
                {copy.askText}
              </p>
              <dl className={s.phones}>
                {[phone.call, phone.whatsapp].map(p => (
                  <div key={p.label}>
                    <dt>{p.label}</dt>
                    <dd>
                      <a href={p.href} {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {nbsp(p.display)}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={s.text}>
              <p className={['t-lead', s.guarantee].join(' ')}>
                <b className={['t-figure', s.strong].join(' ')}>{copy.guaranteeTitle}</b>
                {copy.guaranteeText}
              </p>
              <Link className={s.more} href={copy.more.href}>
                {copy.more.label}
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- an SVG drawing: nothing to resize */}
            <img className={s.signature} src={sign.src} width={sign.width} height={sign.height} alt={sign.alt} loading="lazy" />
            <p className={s.caption}>
              <b>{copy.captionName}</b>
              {copy.captionRole}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
