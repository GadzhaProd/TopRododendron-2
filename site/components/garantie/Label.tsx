// The plant label of the guarantee, hanging on its cord (owner's choice of 20 Nov, round 2 of 21 Nov): a metal eyelet with
// the cord through it, the seal, the guarantee in four short lines and the pdf of the conditions. Beside the document
// from 861 px, where it stays in view while the document scrolls; on the phone it is the page (the document is the pdf,
// owner 21 Nov). Mockup: LABEL in tools/build_garantie4.py. The cord is the mockup's drawing as two files: the back strand
// is painted before the label so the paper covers it.
import Image from 'next/image';
import { label as copy } from '@/content/pages/garantie';
import { Button } from '../Button';
import { DownloadIcon } from '../icons';
import { Seal } from './Seal';
import s from './Label.module.css';

export function Label() {
  return (
    <div className={s.lab}>
      <Image className={[s.cord, s.back].join(' ')} src="/img/garantie/cord-back.svg" width={120} height={180} alt="" />
      <Image className={s.cord} src="/img/garantie/cord.svg" width={120} height={180} alt="" />
      <div className={s.tag}>
        <p className={['t-small', s.brand].join(' ')}>{copy.brand}</p>
        <Seal {...copy.seal} aria={copy.seal.aria} />
        <p className={['t-title', s.name].join(' ')}>{copy.name}</p>
        <ul className={s.short} aria-label={copy.shortLabel}>
          {copy.short.map(item => (
            <li key={item.strong}>
              <b>{item.strong}</b>
              {item.rest}
            </li>
          ))}
        </ul>
        <p className={s.pdf}>
          <Button
            variant="outline"
            block
            className={s.pdfButton}
            href={copy.pdf.href}
            download={copy.pdf.fileName}
            type="application/pdf"
            icon={<DownloadIcon />}
          >
            {copy.pdf.label}
          </Button>
        </p>
      </div>
    </div>
  );
}
