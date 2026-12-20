// The seal of the guarantee: a blind stamp (owner chose Fable's "4 · Tiessing", 21 Nov). A scalloped disc and its two
// rings are pressed into the paper (light from the upper left, a shade to the lower right, no ink); only the lettering
// and "3 maanden" are printed in moss, letterpressed. Mockup: seal_emboss() in tools/build_garantie4.py. The colours are
// the site's tokens; the lettering is set in the site's own fonts.
import s from './Seal.module.css';

type Props = { aria: string; top: string; bottom: string; figure: string; unit: string };

const N = 28;
const R = 111;
const r = 12.4;
const points = Array.from({ length: N }, (_, k) => [
  120 + R * Math.cos((2 * Math.PI * k) / N - Math.PI / 2),
  120 + R * Math.sin((2 * Math.PI * k) / N - Math.PI / 2),
]);
/* the scallops reach about r 128 from the centre with their stroke, offset and blur, so the viewBox has room round the disc */
const scallop =
  `M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}` +
  [...points.slice(1), points[0]].map(([x, y]) => `A${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`).join('') +
  'Z';

/** letterpress: light under the lower right edge, the ink, a shade inside the upper left edge; d is the depth */
function Press({ id, d = 1 }: { id: string; d?: number }) {
  return (
    <filter id={id} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dx={0.8 * d} dy={0.9 * d} result="o" />
      <feFlood style={{ floodColor: 'var(--white)' }} floodOpacity=".95" />
      <feComposite in2="o" operator="in" result="hi" />
      <feComponentTransfer in="SourceAlpha" result="inv">
        <feFuncA type="table" tableValues="1 0" />
      </feComponentTransfer>
      <feOffset in="inv" dx={0.9 * d} dy={d} />
      <feGaussianBlur stdDeviation={0.35 * d} result="ib" />
      <feFlood style={{ floodColor: 'var(--night)' }} floodOpacity={Math.min(0.95, 0.7 * d)} />
      <feComposite in2="ib" operator="in" />
      <feComposite in2="SourceAlpha" operator="in" result="sh" />
      <feMerge>
        <feMergeNode in="hi" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="sh" />
      </feMerge>
    </filter>
  );
}

export function Seal({ aria, top, bottom, figure, unit }: Props) {
  const relief = (
    <>
      <path d={scallop} />
      <circle cx="120" cy="120" r="101" />
      <circle cx="120" cy="120" r="57" />
    </>
  );
  return (
    <svg className={s.seal} viewBox="-10 -10 260 260" role="img" aria-label={aria}>
      <defs>
        <path id="gt-st" d="M43 120a77 77 0 0 1 154 0" />
        <path id="gt-sb" d="M30 120a90 90 0 0 0 180 0" />
        <filter id="gt-ss" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation=".7" />
        </filter>
        <Press id="gt-sp" />
        <Press id="gt-sd" d={1.7} />
        <linearGradient id="gt-sg" gradientUnits="userSpaceOnUse" x1="0" y1="86" x2="0" y2="134">
          <stop offset="0" style={{ stopColor: 'var(--night)' }} />
          <stop offset="1" style={{ stopColor: 'var(--moss)' }} />
        </linearGradient>
      </defs>
      <path d={scallop} className={s.disc} />
      <g fill="none" strokeLinejoin="round">
        <g className={s.shade} strokeWidth="2.2" transform="translate(1.3 1.5)" filter="url(#gt-ss)">
          {relief}
        </g>
        <g className={s.light} strokeWidth="2.2" transform="translate(-1.2 -1.3)" filter="url(#gt-ss)">
          {relief}
        </g>
      </g>
      {/* the lettering is letterpressed: the moss ink pressed into the paper, the figure larger and pressed deeper */}
      <g className={s.ink} filter="url(#gt-sp)">
        <text className={s.sans} fontSize="15" letterSpacing="2.6">
          <textPath href="#gt-st" startOffset="50%" textAnchor="middle">
            {top}
          </textPath>
        </text>
        <text className={s.sans} fontSize="13.5" letterSpacing="2.4">
          <textPath href="#gt-sb" startOffset="50%" textAnchor="middle">
            {bottom}
          </textPath>
        </text>
      </g>
      <g filter="url(#gt-sd)">
        <text x="120" y="132" textAnchor="middle" className={s.serif} fontSize="68" fill="url(#gt-sg)">
          {figure}
        </text>
      </g>
      <g className={s.ink} filter="url(#gt-sp)">
        <text x="120" y="153" textAnchor="middle" className={s.serif} fontSize="19">
          {unit}
        </text>
      </g>
    </svg>
  );
}
