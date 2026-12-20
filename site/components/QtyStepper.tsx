'use client';
'use client';
// Minus · number · plus (cart lines, the variety page, the substrate page). 44 px targets, tabular figures.
// With `inputId` the number can also be typed (a spinbutton: arrow keys step it); the page labels it.
import { useState } from 'react';
import { MinusIcon, PlusIcon } from './icons';
import s from './QtyStepper.module.css';

type Props = {
  value: number;
  min?: number;
  max?: number;
  onChange: (n: number) => void;
  groupLabel: string;
  lessLabel: string;
  moreLabel: string;
  className?: string;
  /** the number is a text field with this id */
  inputId?: string;
};

export function QtyStepper({ value, min = 1, max = 999, onChange, groupLabel, lessLabel, moreLabel, className, inputId }: Props) {
  // what is being typed; null = show the value
  const [text, setText] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const set = (n: number) => {
    setText(null);
    onChange(clamp(n));
  };
  const shown = text ?? String(value);
  return (
    <div className={[s.stepper, className ?? ''].join(' ')} role="group" aria-label={groupLabel}>
      <button type="button" aria-label={lessLabel} disabled={value <= min} onClick={() => set(value - 1)}>
        <MinusIcon />
      </button>
      {inputId ? (
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          role="spinbutton"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          value={shown}
          style={{ width: `${Math.max(1, shown.length)}ch` }}
          onChange={e => {
            // the digits before the first other character: "2,5" is 2, "1e3" is 1
            const digits = /^\s*(\d+)/.exec(e.target.value);
            setText(e.target.value);
            onChange(clamp(digits ? parseInt(digits[1], 10) : min));
          }}
          onBlur={() => setText(null)}
          onKeyDown={e => {
            const step = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
            if (!step) return;
            e.preventDefault();
            set(value + step);
          }}
        />
      ) : (
        <span aria-live="polite">{value}</span>
      )}
      <button type="button" aria-label={moreLabel} disabled={value >= max} onClick={() => set(value + 1)}>
        <PlusIcon />
      </button>
    </div>
  );
}
