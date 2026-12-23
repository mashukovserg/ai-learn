import { createElement } from 'react';
import { getRoomIcon } from '@/components/roomVisuals';

interface TaskStackProps {
  solved: number;
  total: number;
  icon?: string;
  /** Marks the room the learner continues with: the ground plate gets an accent outline. */
  isNext?: boolean;
  className?: string;
}

const CX = 64;
/** Vertical centre of the ground plate; 34 units above the bottom of the viewBox. */
const GROUND_Y = 126;
const HALF_W = 50;
const HALF_H = 25;
const MAX_STACK_HEIGHT = 84;
const MAX_STEP = 7;

const diamond = (cy: number, w = HALF_W, h = HALF_H) =>
  `M${CX} ${cy - h}L${CX + w} ${cy}L${CX} ${cy + h}L${CX - w} ${cy}Z`;

/**
 * A room as an isometric stack: one plate per task, solved plates lit from the
 * bottom up. Height therefore shows the size of the room and colour shows the
 * progress. Decorative for screen readers: callers print the same numbers.
 * Hovering the parent `group` spreads the plates apart.
 */
export default function TaskStack({ solved, total, icon, isNext = false, className = '' }: TaskStackProps) {
  const step = Math.min(MAX_STEP, MAX_STACK_HEIGHT / Math.max(total, 1));
  const thickness = step * 0.62;
  const done = total > 0 && solved >= total;

  return (
    <svg viewBox="0 0 128 160" aria-hidden="true" className={`overflow-visible ${className}`}>
      <path
        d={diamond(GROUND_Y, 62, 31)}
        className={`fill-card-dark ${isNext ? 'stroke-accent-400' : 'stroke-border-emphasis'}`}
        strokeWidth={isNext ? 1.75 : 1}
      />
      {Array.from({ length: total }, (_, i) => {
        const cy = GROUND_Y - (i + 1) * step;
        const lit = i < solved;
        const isTop = i === total - 1;
        return (
          <g
            key={i}
            style={{ '--lift': `${-(i + 1) * 1.4}px` } as React.CSSProperties}
            className="transition-transform duration-300 ease-out group-hover:[transform:translateY(var(--lift))] motion-reduce:transition-none motion-reduce:group-hover:[transform:none]"
          >
            <path
              d={`M${CX - HALF_W} ${cy}L${CX} ${cy + HALF_H}V${cy + HALF_H + thickness}L${CX - HALF_W} ${cy + thickness}Z`}
              className={lit ? 'fill-plate-left' : 'fill-muted'}
            />
            <path
              d={`M${CX + HALF_W} ${cy}L${CX} ${cy + HALF_H}V${cy + HALF_H + thickness}L${CX + HALF_W} ${cy + thickness}Z`}
              className={lit ? 'fill-plate-right' : 'fill-border-emphasis'}
            />
            <path
              d={diamond(cy)}
              strokeWidth={0.75}
              className={lit ? 'fill-plate-top stroke-plate-left' : 'fill-card stroke-border-emphasis'}
            />
            {isTop && (
              // The matrix lays the flat icon onto the top face of the 2:1 projection.
              <g
                transform={`translate(${CX} ${cy}) matrix(1 0.5 -1 0.5 0 0) translate(-13 -13)`}
                className={done ? 'text-accent-950' : isNext ? 'text-accent-300' : 'text-neutral-400'}
              >
                {createElement(getRoomIcon(icon), { size: 26, strokeWidth: 1.75 })}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
