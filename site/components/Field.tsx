// Text fields (DESIGN.md, Text field): 52 px, 13px 16px padding, white at 62 %, 1 px moss edge at 50 %, 14 px radius,
// 16 px text; focus 2 px moss ring offset 3 px; the error in the Error colour under the field.
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import s from './Field.module.css';

type Base = {
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  optional?: ReactNode;
  className?: string;
  /** the hint stays beside the error (it says how to fill the field in) */
  keepHint?: boolean;
};

function Frame({ id, label, hint, error, optional, className, keepHint, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={[s.field, error ? s.invalid : '', className ?? ''].join(' ')}>
      <label className={s.label} htmlFor={id}>
        {label}
        {optional ? <span className={s.optional}> {optional}</span> : null}
      </label>
      {children}
      {hint && (!error || keepHint) ? (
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

function describedBy(id: string, hint: unknown, error: unknown, keepHint?: boolean) {
  const ids = [hint && (!error || keepHint) ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean);
  return ids.length ? ids.join(' ') : undefined;
}

export function TextField({ label, hint, error, optional, className, keepHint, id, ...input }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className} keepHint={keepHint}>
      <input id={fid} className={s.control} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error, keepHint)} {...input} />
    </Frame>
  );
}

export function TextArea({ label, hint, error, optional, className, keepHint, id, ...input }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className} keepHint={keepHint}>
      <textarea id={fid} className={[s.control, s.area].join(' ')} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error, keepHint)} {...input} />
    </Frame>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optional,
  className,
  keepHint,
  id,
  children,
  ...input
}: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Frame id={fid} label={label} hint={hint} error={error} optional={optional} className={className} keepHint={keepHint}>
      <select id={fid} className={[s.control, s.select].join(' ')} aria-invalid={error ? true : undefined} aria-describedby={describedBy(fid, hint, error, keepHint)} {...input}>
        {children}
      </select>
    </Frame>
  );
}
