'use client';
// The withdrawal form, "Koop ongedaan maken": three steps in one card. 1) the order (order number, e-mail, the whole order
// or a part), checked like the checkout; 2) "Klopt dit?" with "Bevestig annulering"; 3) "Ontvangen." with the moment it was
// received and the e-mail as it will look. The port sends nothing (sending is not connected): after the check the
// mockup's confirmation shows, as in the mockup. Mockup: the script annuleren-js (tools/build_annuleren.py).
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { step1 as c1, step2 as c2, step3 as c3, wholeOrder } from '@/content/pages/annuleren';
import { Button } from '../Button';
import { Card } from '../Card';
import { OptionCard } from '../Choice';
import { TextArea, TextField } from '../Field';
import { MailText } from '../MailText';
import { nbsp } from '@/lib/format';
import s from './Cancel.module.css';

type Step = 1 | 2 | 3;
type Field = 'nr' | 'email' | 'deel';
type Errors = Partial<Record<Field, string>>;
type Values = { nr: string; email: string; wat: string; when: string };

const mailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** the moment of confirming: "zaterdag 20 december 2026 om 14:05", the date and the time each on one line */
function moment(d: Date) {
  const weekday = d.toLocaleDateString('nl-NL', { weekday: 'long' });
  const date = d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  const time = `om ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return `${weekday} ${nbsp(date)} ${nbsp(time)}`;
}

/** a text with {nr} {email} {wat} {when} in it; bold: the values stand out (the "Ontvangen." line) */
function Filled({ text, values, bold }: { text: string; values: Values; bold?: boolean }) {
  return text.split('\n').map((line, i) => (
    <span key={i}>
      {i > 0 ? <br /> : null}
      {line.split(/(\{\w+\})/).map((part, k) => {
        const key = /^\{(\w+)\}$/.exec(part)?.[1] as keyof Values | undefined;
        if (!key) return part;
        const value = key === 'email' ? <MailText key={k}>{values.email}</MailText> : values[key];
        return bold ? <b key={k}>{value}</b> : value;
      })}
    </span>
  ));
}

export function Cancel({ className }: { className?: string }) {
  const [step, setStep] = useState<Step>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [what, setWhat] = useState<'heel' | 'deel'>('heel');
  const [values, setValues] = useState<Values>({ nr: '', email: '', wat: '', when: '' });
  const form = useRef<HTMLFormElement>(null);
  const heads = useRef<Record<2 | 3, HTMLHeadingElement | null>>({ 2: null, 3: null });
  const moved = useRef(false);

  // the confirmation page links here with the order number filled in (?nr=TR-10423)
  useEffect(() => {
    const nr = new URLSearchParams(window.location.search).get('nr');
    const input = form.current?.elements.namedItem('nr');
    if (nr && input instanceof HTMLInputElement) input.value = nr.toUpperCase();
  }, []);

  // a new step takes the focus: its heading (so a screen reader reads it); the first field when going back. When the step
  // starts above the visible part, the page moves to it.
  useEffect(() => {
    if (!moved.current) return;
    const target = step === 1 ? form.current?.querySelector<HTMLElement>('[name="nr"]') : heads.current[step];
    target?.focus({ preventScroll: true });
    const section = target?.closest('[data-step]');
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 110;
      if (y < window.scrollY) window.scrollTo(0, Math.max(0, y));
    }
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  /** typing in a field clears its error once the field is right */
  const live = (key: Field, ok: (v: string) => boolean) => ({
    onInput: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (errors[key] && ok(e.currentTarget.value)) setErrors(prev => ({ ...prev, [key]: undefined }));
    },
  });

  function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nr = String(data.get('nr') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const deel = String(data.get('deel') ?? '').trim();
    const found: Errors = {};
    if (!nr) found.nr = c1.nr.error;
    if (!email) found.email = c1.email.errorEmpty;
    else if (!mailOk(email)) found.email = c1.email.error;
    if (what === 'deel' && !deel) found.deel = c1.part.error;
    // drawn first, so the focused field is already described by its error
    flushSync(() => setErrors(found));
    const first = (['nr', 'email', 'deel'] as const).find(key => found[key]);
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setValues({ nr: nr.toUpperCase(), email, wat: what === 'deel' ? deel : wholeOrder, when: '' });
    go(2);
  }

  function confirm() {
    setValues(v => ({ ...v, when: moment(new Date()) }));
    go(3);
  }

  return (
    <Card tone="field" className={[s.flow, className ?? ''].join(' ')} data-done={step === 3 || undefined}>
      <form ref={form} className={s.step} noValidate onSubmit={next} hidden={step !== 1} aria-labelledby="h-s1" data-step>
        <h2 id="h-s1" className={['t-title', s.heading].join(' ')}>
          {c1.title}
        </h2>
        <p className={['t-small', s.no].join(' ')}>{c1.no}</p>
        <div className={s.fields}>
          <TextField
            name="nr"
            label={c1.nr.label}
            hint={c1.nr.hint}
            error={errors.nr}
            type="text"
            required
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            {...live('nr', v => v.trim().length > 0)}
          />
          <TextField
            name="email"
            label={c1.email.label}
            hint={c1.email.hint}
            error={errors.email}
            type="email"
            required
            autoComplete="email"
            {...live('email', mailOk)}
          />
        </div>
        <fieldset className={s.what}>
          <legend>{c1.what.legend}</legend>
          <div className={s.tiles}>
            {c1.what.options.map(option => (
              <OptionCard
                key={option.value}
                name="wat"
                value={option.value}
                title={option.label}
                className={s.tile}
                checked={what === option.value}
                onChange={() => setWhat(option.value)}
              />
            ))}
          </div>
        </fieldset>
        {/* hidden, not removed: what was typed stays when the choice changes back and forth */}
        <div className={s.part} hidden={what !== 'deel'}>
          <TextArea
            name="deel"
            label={c1.part.label}
            error={errors.deel}
            rows={3}
            placeholder={c1.part.placeholder}
            {...live('deel', v => v.trim().length > 0)}
          />
        </div>
        <div className={s.actions}>
          <Button type="submit" className={s.go}>
            {c1.next}
          </Button>
        </div>
      </form>

      <div className={s.step} hidden={step !== 2} aria-labelledby="h-s2" role="group" data-step>
        <h2 id="h-s2" ref={el => { heads.current[2] = el; }} tabIndex={-1} className={['t-title', s.heading].join(' ')}>
          {c2.title}
        </h2>
        <p className={['t-small', s.no].join(' ')}>{c2.no}</p>
        <dl className={s.sum}>
          {c2.rows.map(row => (
            <div key={row.key}>
              <dt className="t-small">{row.label}</dt>
              <dd>{row.key === 'email' ? <MailText narrow>{values.email}</MailText> : values[row.key]}</dd>
            </div>
          ))}
        </dl>
        <div className={s.actions}>
          <Button className={s.go} onClick={confirm}>
            {c2.confirm}
          </Button>
          <button type="button" className={s.back} onClick={() => go(1)}>
            {c2.back}
          </button>
        </div>
      </div>

      <div className={s.step} hidden={step !== 3} aria-labelledby="h-s3" role="group" data-step>
        <h2 id="h-s3" ref={el => { heads.current[3] = el; }} tabIndex={-1} className={['t-title', s.heading].join(' ')}>
          {c3.title}
        </h2>
        <p className={s.done}>
          <Filled text={c3.text} values={values} bold />
        </p>
        <figure className={s.mail}>
          <figcaption className="t-small">{c3.mail.caption}</figcaption>
          <div className={s.mh}>
            {[c3.mail.from, c3.mail.to, c3.mail.subject].map(row => (
              <p key={row.label}>
                <span className={s.ml}>{row.label}</span>
                <span>
                  <Filled text={row.value} values={values} />
                </span>
              </p>
            ))}
          </div>
          <div className={s.mb}>
            {c3.mail.body.map(paragraph => (
              <p key={paragraph}>
                <Filled text={paragraph} values={values} />
              </p>
            ))}
          </div>
        </figure>
        <p className={['t-small', s.mock].join(' ')}>{c3.mock}</p>
      </div>
    </Card>
  );
}
