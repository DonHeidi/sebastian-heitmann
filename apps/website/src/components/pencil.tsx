import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/*
 * Blue Pencil primitives. The strike and underline marks are CSS backgrounds
 * (`.pencil-strike`, `.pencil-link` in global.css) so they follow wrapped
 * lines; the circle is inline SVG so it can take `currentColor`.
 */

// Three hand-drawn open loops with an overshoot, so neighbouring circles
// never look stamped from the same template.
const CIRCLE_PATHS = [
  'M 34 7 C 92 0, 190 5, 195 29 C 200 52, 64 60, 15 47 C -3 39, 5 15, 50 6',
  'M 168 6 C 110 -1, 8 7, 5 31 C 2 54, 140 61, 187 46 C 200 38, 197 12, 146 5',
  'M 22 15 C 62 2, 182 0, 195 27 C 205 50, 92 63, 20 51 C -2 44, 2 22, 40 10',
];

export function Circled({ children, variant = 0, className }: { children: ReactNode; variant?: number; className?: string }) {
  return (
    <span className={cn('relative inline-block', className)}>
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-[-0.3em] left-[-0.42em] h-[calc(100%+0.6em)] w-[calc(100%+0.84em)] overflow-visible text-primary"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={CIRCLE_PATHS[variant % CIRCLE_PATHS.length]}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A margin note: the pencil's voice. Used as the heading of a passage. */
export function MarginNote({
  children,
  as: Tag = 'h2',
  id,
  className,
}: {
  children: ReactNode;
  as?: 'h2' | 'h3' | 'p' | 'span';
  id?: string;
  className?: string;
}) {
  return (
    <Tag id={id} className={cn('font-display text-[1.25rem] leading-snug font-normal text-primary italic', className)}>
      {children}
    </Tag>
  );
}

/** Page sheet: the one container width and gutter every page shares. */
export function Sheet({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'main' | 'header' | 'footer' }) {
  return <Tag className={cn('mx-auto w-full max-w-[80rem] px-6 md:px-10 lg:px-16', className)}>{children}</Tag>;
}

/**
 * A passage of the manuscript: the margin note on the left (the section's
 * heading), what stands on the right. Below 1024px the note sits above.
 */
export function Passage({
  note,
  id,
  children,
  className,
  noteClassName,
}: {
  note: ReactNode;
  id: string;
  children: ReactNode;
  className?: string;
  noteClassName?: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-note`}
      id={id}
      className={cn('grid grid-cols-1 gap-x-12 gap-y-5 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]', className)}
    >
      <MarginNote id={`${id}-note`} className={cn('lg:pt-[0.4rem]', noteClassName)}>
        {note}
      </MarginNote>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Staggered strike-through for one span of the draft; `delay` in seconds. */
export function Struck({ children, delay = 0, animate = true }: { children: ReactNode; delay?: number; animate?: boolean }) {
  return (
    <span className={cn('pencil-strike', animate && 'pencil-draw')} style={{ '--d': `${delay}s` } as CSSProperties}>
      {children}
    </span>
  );
}
