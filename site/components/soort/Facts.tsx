// The four facts under the name, each with its own small drawing (owner, 25 Nov). Mockup: .so-facts.
import { facts as copy } from '@/content/pages/soort';
import { factCopy, positionLabel, type Variety } from '@/content/varieties';
import { BloomIcon, HardyIcon, HeightIcon, PositionIcon } from '../icons';
import s from './Facts.module.css';

export function Facts({ variety: v }: { variety: Variety }) {
  // the order pairs a short fact with a long one, so the two-by-two grid fits a phone
  const items = [
    { icon: <BloomIcon size={19} />, label: copy.bloom, text: v.bloom },
    { icon: <PositionIcon size={19} position={v.position} />, label: copy.position, text: positionLabel[v.position] },
    { icon: <HeightIcon size={19} />, label: copy.height, text: factCopy.height(v.height) },
    { icon: <HardyIcon size={19} />, label: '', text: factCopy.hardy(v.hardy) },
  ];
  return (
    <div className={s.wrap}>
      <ul className={s.facts} role="list">
        {items.map(i => (
          <li key={i.text}>
            {i.icon}
            <span>
              {i.label ? <span className="sr-only">{i.label}: </span> : null}
              {i.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
