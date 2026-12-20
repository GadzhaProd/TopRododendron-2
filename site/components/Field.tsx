// Text fields (DESIGN.md, Text field): 52 px, 13px 16px padding, white at 62 %, 1 px moss edge at 50 %, 14 px radius,
// 16 px text; focus 2 px moss ring offset 3 px; the error in the Error colour under the field.
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import s from './Field.module.css';

type Base = { label: ReactNode; hint?: ReactNode; error?: string; optional?: ReactNode; className?: string };

function Frame({ id, label, hint, error, optional, className, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={[s.field, error ? s.invalid : '', className ?? ''].join(' ')}>
      <label className={s.label} htmlFor={id}>
        {label}
        {optional ? <span className={s.optional}> {optional}</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p className={s.hint} id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className={s.error} id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint: unknown, error: unknown) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function TextField({ label, hint, error, optional, className, id, ...input }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input id={fid} className={s.control} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error)} {...input} />
    </Frame>
  );
}

export function TextArea({ label, hint, error, optional, className, id, ...input }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea id={fid} className={[s.control, s.area].join(' ')} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error)} {...input} />
    </Frame>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optional,
  className,
  id,
  children,
  ...input
}: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className}>
      <select id={fid} className={[s.control, s.select].join(' ')} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error)} {...input}>
        {children}
      </select>
    </Frame>
  );
}
