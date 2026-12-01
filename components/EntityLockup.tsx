import { useId } from "react";
import type { Entity } from "@/lib/site-config";

/** Gradient stop offsets (percent) for the Q and P letterforms, as in the official lockups. */
const Q_STOP_OFFSETS = [0, 20, 40, 50, 60, 75, 88, 100] as const;
const P_STOP_OFFSETS = [0, 22, 42, 50, 60, 78, 100] as const;

interface EntityLockupProps {
  entity: Entity;
  /** Tailwind height class; width follows the 4:1 aspect ratio. */
  className?: string;
}

/**
 * The official expanded QP lockup for one entity (see /public/logo), drawn
 * inline so its type uses the page's own Cormorant Garamond rather than a
 * font an `<img>` SVG cannot load.
 */
export function EntityLockup({ entity, className = "h-12" }: EntityLockupProps) {
  const uid = useId();
  const qId = `q${uid}`;
  const pId = `p${uid}`;
  const { palette } = entity;

  return (
    <svg
      viewBox="0 0 520 130"
      className={`${className} w-auto`}
      role="img"
      aria-label={entity.legalName}
    >
      <defs>
        <linearGradient id={qId} x1="0%" y1="0%" x2="100%" y2="100%">
          {palette.q.map((color, i) => (
            <stop key={`${color}-${Q_STOP_OFFSETS[i]}`} offset={`${Q_STOP_OFFSETS[i]}%`} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={pId} x1="0%" y1="0%" x2="100%" y2="100%">
          {palette.p.map((color, i) => (
            <stop key={`${color}-${P_STOP_OFFSETS[i]}`} offset={`${P_STOP_OFFSETS[i]}%`} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <g className="font-wordmark">
        <text x="20" y="98" fontWeight="600" fontSize="85" fill={`url(#${qId})`}>
          Q
        </text>
        <text x="100" y="98" fontWeight="600" fontSize="85" fill={`url(#${pId})`}>
          P
        </text>
      </g>
      <line x1="195" y1="20" x2="195" y2="110" stroke={palette.rule} strokeWidth="1" />
      <text
        x="215"
        y="68"
        className="font-wordmark"
        fontWeight="300"
        fontSize="28"
        letterSpacing="3"
        fill={palette.text}
      >
        {entity.lockupName}
      </text>
      <text
        x="216"
        y="92"
        fontFamily="Helvetica Neue, Arial, sans-serif"
        fontSize="10"
        letterSpacing="5"
        fill={palette.text}
      >
        {entity.lockupSuffix}
      </text>
    </svg>
  );
}
