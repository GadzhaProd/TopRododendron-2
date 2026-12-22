'use client';
// Every kind of choice has one chosen state: the sage → butter wash, with a moss tick on tiles and a 1.5 px moss edge on
// option cards (DESIGN.md, Choices and fields). The native input stays in the DOM for keyboard and screen readers.
import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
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
  tint,
  className,
  ...input
}: InputProps & {
  type?: 'radio' | 'checkbox';
  label: ReactNode;
  sub?: ReactNode;
  /** 'corner': the tick sits bottom right, beside the second line, so it never meets a long label */
  tick?: boolean | 'corner';
  /** a variety's own soft colour (`glow`): the chosen tile flows from the sage into it (the calculator's varieties only) */
  tint?: string;
  className?: string;
}) {
  return (
    <label className={[s.tile, tint ? s.tinted : '', className ?? ''].join(' ')} style={tint ? ({ '--g': tint } as CSSProperties) : undefined}>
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

/** An option card (checkout delivery and payment, the cancellation form): white at 62 %, 16 px radius, moss edge at 80 %. */
export function OptionCard({
  type = 'radio',
  title,
  children,
  aside,
  className,
  ...input
}: InputProps & {
  type?: 'radio' | 'checkbox';
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <label className={[s.option, className ?? ''].join(' ')}>
      <input type={type} className={s.input} {...input} />
      <span className={s.optionFace}>
        <span className={s.mark} aria-hidden="true" />
        <span className={s.optionText}>
          <b>{title}</b>
          {children ? <span>{children}</span> : null}
        </span>
        {aside ? <span className={s.aside}>{aside}</span> : null}
      </span>
    </label>
  );
}
