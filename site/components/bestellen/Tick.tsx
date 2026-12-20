// A single checkbox row ("Ik bestel zakelijk", the other invoice address). The chosen mark is the moss box with a tick.
import { CheckIcon } from '../icons';
import s from './Steps.module.css';

export function Tick({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className={s.tick}>
      <input type="checkbox" id={name} name={name} checked={checked} onChange={e => onChange(e.target.checked)} />
      <span>
        <i aria-hidden="true">
          <CheckIcon size={14} />
        </i>
        {label}
      </span>
    </label>
  );
}
