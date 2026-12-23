import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Circled, MarginNote } from '../pencil';

/*
 * The Blue Pencil vocabulary for the service pages. Same manuscript as the
 * home page: margin notes carry the structure, what stands is set in ink,
 * and the pencil cuts what is excluded (scope exclusions, the alternatives in
 * a comparison) instead of hiding it.
 */

export const marginGrid = 'grid grid-cols-1 gap-x-12 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]';

export function ServiceOpening({
  note,
  headline,
  subline,
  children,
}: {
  note: string;
  headline: string;
  subline: string;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className={cn(marginGrid, 'gap-y-6 pt-14 md:pt-20 lg:pt-24')}>
      <MarginNote as="p" className="text-[1.375rem] lg:pt-[0.9rem]">
        {note}
      </MarginNote>
      <div className="min-w-0">
        <h1
          id="page-title"
          className="max-w-[60rem] font-display text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.03em] text-foreground"
          style={{ fontVariationSettings: '"opsz" 72' }}
        >
          {headline}
        </h1>
        <p className="mt-8 max-w-[40rem] text-[1.25rem] leading-[1.55] text-text-secondary md:text-[1.375rem]">{subline}</p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** A passage with a margin note and an optional headline in ink. */
export function Section({
  id,
  note,
  headline,
  children,
  className,
}: {
  id?: string;
  /** Omit for a passage that needs no margin note; then `headline` is required. */
  note?: string;
  headline?: string;
  children?: ReactNode;
  className?: string;
}) {
  const labelId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={labelId} className={cn(marginGrid, 'scroll-mt-8 gap-y-5', className)}>
      {!note ? (
        <div aria-hidden="true" className="hidden lg:block" />
      ) : headline ? (
        <MarginNote as="p" className="lg:pt-[0.5rem]">
          {note}
        </MarginNote>
      ) : (
        <MarginNote id={labelId} className="lg:pt-[0.2rem]">
          {note}
        </MarginNote>
      )}
      <div className="min-w-0">
        {headline && (
          <h2
            id={labelId}
            className="mb-8 max-w-[48rem] font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.025em] text-foreground"
          >
            {headline}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

export function Prose({ paragraphs, className, large }: { paragraphs: string[]; className?: string; large?: boolean }) {
  return (
    <div className={cn('flex max-w-[40rem] flex-col gap-5', className)}>
      {paragraphs.map((p, i) => (
        <p
          key={i}
          className={cn(
            'leading-[1.6] text-text-secondary',
            large ? 'text-[1.25rem] md:text-[1.375rem]' : 'text-[1.125rem] md:text-[1.1875rem]',
          )}
        >
          {p}
        </p>
      ))}
    </div>
  );
}

/** A sub-label inside a passage, in the pencil's quieter voice. */
export function SubNote({ children, as: Tag = 'h3', className }: { children: ReactNode; as?: 'h3' | 'h4' | 'p'; className?: string }) {
  return <Tag className={cn('mb-3 text-[1.0625rem] text-muted-foreground italic', className)}>{children}</Tag>;
}

/**
 * Items, one per line. `struck` cuts each item in pencil: used for what an
 * offer leaves out, so the exclusion is read rather than hidden.
 */
export function Items({ items, struck, className }: { items: string[]; struck?: boolean; className?: string }) {
  return (
    <ul className={cn('flex max-w-[42rem] flex-col gap-2.5', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn('text-[1.125rem] leading-[1.5]', struck ? 'text-muted-foreground' : 'text-foreground')}
        >
          {struck ? <span className="pencil-strike">{item}</span> : item}
        </li>
      ))}
    </ul>
  );
}

/** Included / not included, side by side; exclusions struck. */
export function Scope({
  includedLabel,
  included,
  notIncludedLabel,
  notIncluded,
}: {
  includedLabel: string;
  included: string[];
  notIncludedLabel: string;
  notIncluded: string[];
}) {
  return (
    <div className="grid max-w-[60rem] grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
      <div>
        <SubNote>{includedLabel}</SubNote>
        <Items items={included} />
      </div>
      <div>
        <SubNote>{notIncludedLabel}</SubNote>
        <Items items={notIncluded} struck />
      </div>
    </div>
  );
}

/**
 * A comparison where `ownIndex` is this offer's column. The other columns are
 * set in muted text and struck in pencil: the editor's verdict on the
 * alternatives, still legible. Table on wide screens, stacked rows below.
 */
export function Comparison({
  headers,
  rows,
  ownIndex,
  caption,
}: {
  headers: string[];
  rows: Array<{ label: string; cells: string[] }>;
  ownIndex: number;
  caption: string;
}) {
  const cell = (text: string, i: number) =>
    i === ownIndex ? <span className="text-foreground">{text}</span> : <span className="pencil-strike text-muted-foreground">{text}</span>;
  return (
    <>
      <table className="hidden w-full max-w-[64rem] border-collapse text-left md:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td />
            {headers.map((h, i) => (
              <th
                key={h}
                scope="col"
                className={cn(
                  'pb-4 align-bottom text-[1.0625rem] leading-snug font-normal italic',
                  i === ownIndex ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-border">
              <th scope="row" className="w-[18%] py-4 pr-6 align-top text-[1.0625rem] font-semibold text-foreground">
                {r.label}
              </th>
              {r.cells.map((c, i) => (
                <td key={i} className={cn('py-4 pr-6 align-top text-[1.0625rem] leading-[1.5]', i === ownIndex && 'font-medium')}>
                  {cell(c, i)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="flex flex-col gap-8 md:hidden">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="mb-2 text-[1.125rem] font-semibold text-foreground">{r.label}</dt>
            {r.cells.map((c, i) => (
              <dd key={i} className="mb-1.5 text-[1.0625rem] leading-[1.45]">
                <span className={cn('mr-2 italic', i === ownIndex ? 'text-primary' : 'text-muted-foreground')}>{headers[i]}:</span>
                {cell(c, i)}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </>
  );
}

export function Faq({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <div className="flex max-w-[46rem] flex-col">
      {items.map((item) => (
        <details key={item.q} className="group border-t border-border py-5 last:border-b">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-[1.25rem] leading-snug text-foreground marker:hidden hover:text-primary [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="shrink-0 font-display text-[1.5rem] leading-none text-primary transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-[40rem] text-[1.125rem] leading-[1.6] text-text-secondary">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Action({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      className="pencil-link font-display text-[1.75rem] leading-tight font-medium tracking-[-0.015em] md:text-[2rem]"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

/** A price: the figure that matters on an offer, circled. */
export function Price({ children, variant = 0 }: { children: string; variant?: number }) {
  return (
    <p className="font-display text-[1.5rem] leading-none font-medium text-foreground">
      <Circled variant={variant}>
        <span className="inline-block px-[0.15em] py-[0.1em] whitespace-nowrap">{children}</span>
      </Circled>
    </p>
  );
}

/** Pull-out line: a sentence the page stands on, in ink at display size. */
export function Standing({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[46rem] font-display text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em] text-foreground">
      {children}
    </p>
  );
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-28 md:gap-36">{children}</div>;
}
