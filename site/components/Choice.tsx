'use client';
// Every kind of choice wears one face (Choice.module.css, .face): the same answer to the pointer and the finger, the same
// chosen state (wash and moss tick, no outline), the same focus ring for the keyboard (DESIGN.md, Choices and fields). The
// native input stays in the DOM for keyboard and screen readers.
import type { CSSProperties, InputHTMLAttributes, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { CheckIcon } from './icons';
import s from './Choice.module.css';

// no HTML `title`: OptionCard's `title` is its heading and may be more than a string
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'className' | 'title'>;

/* The focus ring belongs to the keyboard. :focus-visible alone also draws it after a click on the tile that already has the
   focus, and when Shift or Cmd is pressed after a click (a screenshot, a shortcut); so a pointer marks its tile, until a key
   that moves or chooses is pressed or the focus leaves. */
const MODIFIERS = ['Shift', 'Control', 'Alt', 'AltGraph', 'Meta', 'CapsLock', 'Fn'];
const unmark = (e: SyntheticEvent<HTMLInputElement>) => void delete e.currentTarget.dataset.pointer;
const keyboardRing = {
  onPointerDown: (e: SyntheticEvent<HTMLInputElement>) => void (e.currentTarget.dataset.pointer = ''),
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => {
    if (!MODIFIERS.includes(e.key)) unmark(e);
  },
  onBlur: unmark,
};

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
      <input type={type} className={s.input} {...keyboardRing} {...input} />
      <span className={[s.face, s.tileFace].join(' ')}>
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

/** An option card (checkout delivery and payment, the cancellation form, the quote form): 16 px radius, a round mark that
 *  becomes the tick. */
export function OptionCard({
  title,
  children,
  aside,
  className,
  ...input
}: InputProps & {
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <label className={[s.option, className ?? ''].join(' ')}>
      <input type="radio" className={s.input} {...keyboardRing} {...input} />
      <span className={[s.face, s.optionFace].join(' ')}>
        <span className={s.mark} aria-hidden="true">
          <span className={s.tick}>
            <CheckIcon size={18} />
          </span>
        </span>
        <span className={s.optionText}>
          <b>{title}</b>
          {children ? <span>{children}</span> : null}
        </span>
        {aside ? <span className={s.aside}>{aside}</span> : null}
      </span>
    </label>
  );
}

/** A day of the calendar. */
export function ChoiceDay({ day, className, onPointerDown, ...input }: Omit<InputProps, 'onPointerDown'> & { day: number; className?: string; onPointerDown?: () => void }) {
  return (
    <label className={[s.day, className ?? ''].join(' ')} onPointerDown={onPointerDown}>
      <input type="radio" className={s.input} {...keyboardRing} {...input} />
      <span className={[s.face, s.dayFace].join(' ')}>
        <b>{day}</b>
        <span className={s.tick} aria-hidden="true">
          <CheckIcon size={12} strokeWidth={2.2} />
        </span>
      </span>
    </label>
  );
}
