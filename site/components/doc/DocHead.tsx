// The head of a document page (Plantgids; voorwaarden, privacy and annuleren share it): breadcrumb, H1 at the page-title
// step, one line and, on the legal pages, the version under it. Mockup: section.lg-head (tools/legal.css).
import { Breadcrumb } from '../Breadcrumb';
import { RichText } from './RichText';
import s from './DocHead.module.css';

type Props = { id?: string; crumb: string; title: string; lead?: string; version?: string };

export function DocHead({ id = 'kop', crumb, title, lead, version }: Props) {
  const heading = `h-${id}`;
  return (
    <section id={id} aria-labelledby={heading}>
      <div className={['frame', s.in].join(' ')}>
        <Breadcrumb className={s.crumb} current={crumb} />
        <h1 id={heading} className="t-page-title">
          {title}
        </h1>
        {lead ? (
          <p className={['t-lead', 'ink-2', s.lead].join(' ')}>
            <RichText text={lead} />
          </p>
        ) : null}
        {version ? <p className={['t-small', 'ink-muted', s.version].join(' ')}>{version}</p> : null}
      </div>
    </section>
  );
}
