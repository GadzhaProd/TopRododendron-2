// The guarantee page: the head, the plant label (with the pdf), the contacts for the phone and the document. Mockup:
// main > div.in.gt in garantie.html. Texts: content/pages/garantie.ts.
import { head, help } from '@/content/pages/garantie';
import { Breadcrumb } from '../Breadcrumb';
import { Doc } from './Doc';
import { Label } from './Label';
import s from './Garantie.module.css';

export function Garantie() {
  return (
    <div className={s.wrap}>
      <div className={['frame', s.gt].join(' ')}>
        <div className={s.head}>
          <Breadcrumb className={s.crumb} current={head.crumb} />
          <h1 className="t-display">
            {head.title.map(line => (
              <span key={line} className={s.line}>
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className={['t-lead', 'ink-2', s.lead].join(' ')}>
            <b>{head.lead.strong}</b>
            {head.lead.rest}
          </p>
        </div>
        <Label />
        <div className={s.help}>
          <h2 className="t-title">{help.title}</h2>
          <p>{help.text}</p>
          <dl>
            {help.ways.map(way => (
              <div key={way.term}>
                <dt className="t-small">{way.term}</dt>
                <dd>
                  <a href={way.href} {...(way.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {way.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Doc />
      </div>
    </div>
  );
}
