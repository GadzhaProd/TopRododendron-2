'use client';
// Minus · number · plus (cart lines, the variety page, the substrate page). 44 px targets, tabular figures.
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
};

export function QtyStepper({ value, min = 1, max = 999, onChange, groupLabel, lessLabel, moreLabel, className }: Props) {
  return (
    <div className={[s.stepper, className ?? ''].join(' ')} role="group" aria-label={groupLabel}>
      <button type="button" aria-label={lessLabel} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <MinusIcon />
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label={moreLabel} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <PlusIcon />
      </button>
    </div>
  );
}
