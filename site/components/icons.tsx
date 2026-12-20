// The site's line icons (from the approved mockup): one round stroke, currentColor, always aria-hidden.
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 19, strokeWidth = 1.7, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);

export const WhatsAppIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </Icon>
);

export const CartIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </Icon>
);

export const CloseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
);

export const TrashIcon = (p: IconProps) => (
  <Icon strokeWidth={1.6} {...p}>
    <path d="M4 7h16M9 7V4.8c0-.4.4-.8.8-.8h4.4c.4 0 .8.4.8.8V7M6.5 7l.8 12.2c.1 1 .9 1.8 1.9 1.8h5.6c1 0 1.8-.8 1.9-1.8L17.5 7M10 11v6M14 11v6" />
  </Icon>
);

export const InstagramIcon = (p: IconProps) => (
  <Icon strokeWidth={1.6} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
  </Icon>
);

/** minus and plus of the quantity steppers (16-unit grid of the mockup) */
export const MinusIcon = ({ size = 14, ...p }: IconProps) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true" focusable="false" {...p}>
    <path d="M3.5 8h9" />
  </svg>
);
export const PlusIcon = ({ size = 14, ...p }: IconProps) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true" focusable="false" {...p}>
    <path d="M3.5 8h9M8 3.5v9" />
  </svg>
);

/** the moss tick of a chosen tile */
export const CheckIcon = ({ size = 16, ...p }: IconProps) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

/* The facts of a variety (owner, 25 Nov): one family, a 24 box, one round stroke, no fills but the small heart of the
   bloom. Mockup: tools/soort.py. */
export const BloomIcon = (p: IconProps) => (
  <Icon size={17} strokeWidth={1.5} {...p}>
    {[0, 72, 144, 216, 288].map(a => (
      <path key={a} d="M12 11.3c-2.2-1.6-2.7-4.9 0-7.6 2.7 2.7 2.2 6 0 7.6z" transform={`rotate(${a} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none" />
  </Icon>
);
export const HeightIcon = (p: IconProps) => (
  <Icon size={17} strokeWidth={1.5} {...p}>
    <path d="M6.5 3.5h11M6.5 20.5h11M12 7v10M8.8 10.2 12 7l3.2 3.2M8.8 13.8 12 17l3.2-3.2" />
  </Icon>
);
export const HardyIcon = (p: IconProps) => (
  <Icon size={17} strokeWidth={1.5} {...p}>
    {[0, 60, 120, 180, 240, 300].map(a => (
      <path key={a} d="M12 12V3.6M10.3 5.2 12 6.9l1.7-1.7" transform={`rotate(${a} 12 12)`} />
    ))}
  </Icon>
);

/* the position as light: rays all round, rays on one side, the sun half hidden behind a tree */
const RAY = 'M12 3.2v2.3';
const HalfDisc = () => (
  <>
    <circle cx="12" cy="12" r="3.7" />
    <path d="M12 8.3a3.7 3.7 0 0 1 0 7.4z" fill="currentColor" stroke="none" />
  </>
);
export const PositionIcon = ({ position, ...p }: IconProps & { position: 'zon' | 'half' | 'schaduw' }) => (
  <Icon size={17} strokeWidth={1.5} {...p}>
    {position === 'schaduw' ? (
      <>
        <circle cx="14" cy="12.2" r="6" />
        <path d="M14 14.6V22M10.6 22h6.8M14 17.6l2.3-2.3" />
        <path d="M10.6 7.25A3.4 3.4 0 1 0 8.26 10.43M7.2 1.3v1.2M1.3 7.2h1.2M3 3l.85.85" />
      </>
    ) : (
      <>
        <HalfDisc />
        {(position === 'zon' ? [0, 45, 90, 135, 180, 225, 270, 315] : [180, 225, 270, 315, 0]).map(a => (
          <path key={a} d={RAY} transform={`rotate(${a} 12 12)`} />
        ))}
      </>
    )}
  </Icon>
);

/** the small chevron at the end of a row that is a link (16-unit grid of the mockup) */
export const ChevronRightIcon = ({ size = 14, ...p }: IconProps) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
);

/** a small arrow for text links (never on action buttons: owner, 14 Dec) */
export const ArrowRightIcon = ({ size = 16, ...p }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const ChevronDownIcon = ({ size = 16, ...p }: IconProps) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);

export const DownloadIcon = ({ size = 16, ...p }: IconProps) => (
  <Icon size={size} strokeWidth={1.8} {...p}>
    <path d="M12 3v13.5M6 12l6 6 6-6M4.5 21h15" />
  </Icon>
);
