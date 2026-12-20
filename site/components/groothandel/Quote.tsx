'use client';
// The request for a quote. The fields are checked; nothing is sent yet (the port does not connect sending): a valid
// request shows the mockup's confirmation. Mockup: #offerte and the scripts groothandel-js, groothandel-d-js.
import Link from 'next/link';
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { formId, quote as copy } from '@/content/pages/groothandel';
import { Button } from '../Button';
import { Card } from '../Card';
import { OptionCard } from '../Choice';
import { TextArea, TextField } from '../Field';
import s from './Quote.module.css';

/** the required fields, in the order of the form */
const REQUIRED = ['bedrijf', 'naam', 'email', 'soorten', 'wijze'] as const;
type Key = (typeof REQUIRED)[number];
type Errors = Partial<Record<Key, string>>;

const valid = (key: Key, value: string) => (key === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) : value.trim().length > 0);

export function Quote() {
  const [errors, setErrors] = useState<Errors>({});
  const [wijze, setWijze] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  /** an error that appears on leaving a field, for a screen reader */
  const [said, setSaid] = useState('');
  const done = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  const set = (key: Key, message?: string) => setErrors(e => ({ ...e, [key]: message }));

  /** leaving a field checks it once something was typed; typing clears its error, so the form does not jump */
  const checks = (key: Exclude<Key, 'wijze'>) => ({
    name: key,
    required: true,
    error: errors[key],
    onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.currentTarget.value;
      if (!value.trim() && !errors[key]) return;
      const message = valid(key, value) ? undefined : copy.fields[key].error;
      set(key, message);
      setSaid(message ?? '');
    },
    onInput: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (errors[key] && valid(key, e.currentTarget.value)) set(key);
    },
  });

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    for (const key of REQUIRED) if (!valid(key, String(data.get(key) ?? ''))) next[key] = copy.fields[key].error;
    // drawn first, so the focused field is already described by its error
    flushSync(() => {
      setErrors(next);
      setSaid('');
    });
    const first = REQUIRED.find(key => next[key]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    timer.current = window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 700);
  }

  return (
    <section id={formId} className={s.section} aria-labelledby="h-req">
      <div className="frame">
        <h2 id="h-req" className="t-headline">
          {copy.title}
        </h2>
        {/* after sending, the confirmation stands alone */}
        <p className={['t-lead', s.intro].join(' ')} hidden={sent}>
          {copy.intro.before}
          <Link href={copy.intro.link.href}>{copy.intro.link.text}</Link>
          {copy.intro.after}{' '}
          <span className={s.call}>
            {copy.intro.call}{' '}
            <a className={s.tel} href={copy.intro.phone.href}>
              {copy.intro.phone.text}
            </a>
            .
          </span>
        </p>

        {/* the phone bar goes once this card comes up */}
        <Card tone="paper" className={s.card} data-gh-card data-sent={sent || undefined}>
          {sent ? null : (
            <form className={s.form} noValidate onSubmit={submit}>
              <TextField {...checks('bedrijf')} label={copy.fields.bedrijf.label} className={s.bedrijf} type="text" autoComplete="organization" />
              <TextField {...checks('naam')} label={copy.fields.naam.label} className={s.naam} type="text" autoComplete="name" />
              <TextField {...checks('email')} label={copy.fields.email.label} className={s.email} type="email" autoComplete="email" />
              <TextArea {...checks('soorten')} label={copy.fields.soorten.label} hint={copy.fields.soorten.hint} keepHint className={s.soorten} rows={4} />
              <TextField
                name="tel"
                label={copy.fields.tel.label}
                optional={copy.optional}
                hint={copy.fields.tel.hint}
                className={s.tel2}
                type="tel"
                autoComplete="tel"
              />
              <TextField name="week" label={copy.fields.week.label} optional={copy.optional} hint={copy.fields.week.hint} className={s.week} type="text" />

              <fieldset className={s.wijze}>
                <legend id="l-wijze">{copy.fields.wijze.label}</legend>
                <div
                  className={s.pick}
                  role="radiogroup"
                  aria-labelledby="l-wijze"
                  aria-required="true"
                  aria-invalid={errors.wijze ? true : undefined}
                  aria-describedby={errors.wijze ? 'e-wijze' : undefined}
                >
                  {copy.fields.wijze.options.map(option => (
                    <OptionCard
                      key={option.value}
                      name="wijze"
                      value={option.value}
                      title={option.label}
                      mark={false}
                      className={s.option}
                      checked={wijze === option.value}
                      aria-describedby={errors.wijze ? 'e-wijze' : undefined}
                      onChange={() => {
                        setWijze(option.value);
                        set('wijze');
                      }}
                    />
                  ))}
                </div>
                {errors.wijze ? (
                  <p className={s.error} id="e-wijze">
                    {errors.wijze}
                  </p>
                ) : null}
              </fieldset>

              {/* hidden, not removed: what was typed stays when the choice changes back and forth */}
              <div className={s.plaats} hidden={wijze !== 'bezorgen'}>
                <TextField name="plaats" label={copy.fields.plaats.label} optional={copy.optional} type="text" autoComplete="address-level2" />
              </div>

              <div className={s.send}>
                <Button type="submit" className={s.submit} disabled={sending}>
                  {sending ? copy.sending : copy.send}
                </Button>
                <p className={['t-small', s.privacy].join(' ')}>
                  {copy.privacy.before}
                  <Link href={copy.privacy.link.href}>{copy.privacy.link.text}</Link>
                  {copy.privacy.after}
                </p>
              </div>
              <p className="sr-only" aria-live="polite">
                {said}
              </p>
            </form>
          )}
          <div ref={done} className={s.done} role="status" tabIndex={-1} hidden={!sent}>
            <h3 className="t-title">{copy.done.title}</h3>
            <p>{copy.done.text}</p>
            <p>
              {copy.done.call}{' '}
              <a href={copy.done.phone.href}>{copy.done.phone.text}</a>.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
