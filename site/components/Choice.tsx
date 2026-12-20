'use client';
// Every kind of choice has one chosen state: the sage → butter wash, with a moss tick on tiles and a 1.5 px moss edge on
// option cards (DESIGN.md, Choices and fields). The native input stays in the DOM for keyboard and screen readers.
import type { InputHTMLAttributes, ReactNode } from 'react';
import { CheckIcon } from './icons';
import s from './Choice.module.css';

// no HTML `title`: OptionCard's `title` is its heading and may be more than a string
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'className' | 'title'>;

/** A tile: Paper, 14 px radius, at least 44 px high; a label and an optional second line (a price). */
export function ChoiceTile({
  type = 'radio',
  label,
  sub,
  tick = true,
  className,
  ...input
}: InputProps & {
  type?: 'radio' | 'checkbox';
  label: ReactNode;
  sub?: ReactNode;
  /** 'corner': the tick sits bottom right, beside the second line, so it never meets a long label */
  tick?: boolean | 'corner';
  className?: string;
}) {
  return (
    <label className={[s.tile, className ?? ''].join(' ')}>
      <input type={type} className={s.input} {...input} />
      <span className={s.tileFace}>
        <span className={s.tileText}>
          <b>{label}</b>
          {sub ? <em>{sub}</em> : null}
        </span>
        {tick ? (
          <span className={[s.tick, tick === 'corner' ? s.corner : ''].join(' ')} aria-hidden="true">
            <CheckIcon size={16} />
          </span>
        ) : null}
      </span>
    </label>
  );
}

/** An option card (checkout delivery and payment, the cancellation form): white at 62 %, 16 px radius, moss edge at 50 %. */
export function OptionCard({
  type = 'radio',
  title,
  children,
  aside,
  mark = true,
  className,
  ...input
}: InputProps & {
  type?: 'radio' | 'checkbox';
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  /** false: no round mark, the wash and the moss edge alone say it is chosen */
  mark?: boolean;
  className?: string;
}) {
  return (
    <label className={[s.option, className ?? ''].join(' ')}>
      <input type={type} className={s.input} {...input} />
      <span className={s.optionFace}>
        {mark ? <span className={s.mark} aria-hidden="true" /> : null}
        <span className={s.optionText}>
          <b>{title}</b>
          {children ? <span>{children}</span> : null}
        </span>
        {aside ? <span className={s.aside}>{aside}</span> : null}
      </span>
    </label>
  );
}
