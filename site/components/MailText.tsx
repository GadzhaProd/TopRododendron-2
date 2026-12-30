import { Fragment } from 'react';

/** An e-mail address in running text: where it does not fit its line it breaks after the "@", never in a word and never
    with a hyphen that is not in the address. `narrow`: alone in a narrow column it may break after a dot too. */
export function MailText({ children, narrow }: { children: string; narrow?: boolean }) {
  return (
    <span className="no-hyphens">
      {children.split(narrow ? /(?<=[@.])/ : /(?<=@)/).map((part, i) => (
        <Fragment key={i}>
          {i ? <wbr /> : null}
          {part}
        </Fragment>
      ))}
    </span>
  );
}
