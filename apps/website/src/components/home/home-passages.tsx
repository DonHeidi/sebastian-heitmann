import type { Strings } from '@/i18n/types';
import type { Locale } from '@/i18n/utils';
import { Circled, MarginNote, Passage } from '../pencil';

/* The home page passages that follow the edit. Each is a Passage: a margin
   note as its heading on the left, what stands on the right. */

export function SituationsPassage({ situations }: { situations: Strings['situations'] }) {
  return (
    <Passage id="when" note={situations.label}>
      <ul className="flex max-w-[44rem] flex-col gap-5">
        {situations.items.map((item) => (
          <li key={item} className="text-[1.375rem] leading-[1.4] text-foreground md:text-[1.625rem]">
            {/[.!?]$/.test(item) ? item : `${item}.`}
          </li>
        ))}
      </ul>
    </Passage>
  );
}

export function ResultsPassage({ proof }: { proof: Strings['proof'] }) {
  return (
    <section aria-labelledby="results-note" id="results">
      <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <MarginNote id="results-note" className="mb-8 lg:mb-10">
          {proof.resultsLabel}
        </MarginNote>
      </div>
      <ul className="flex flex-col gap-14 md:gap-16">
        {proof.cases.map((c, i) => (
          <li
            key={c.tag}
            className="grid grid-cols-1 gap-x-12 gap-y-3 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]"
          >
            <h3 className="text-[1rem] leading-snug text-muted-foreground italic lg:pt-[1.1rem]">{c.tag}</h3>
            <div className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-[minmax(0,27rem)_minmax(0,1fr)]">
              <p className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-foreground">
                <Circled variant={i}>
                  <span className="px-[0.1em] whitespace-nowrap">{c.metric}</span>
                </Circled>
                <span className="mt-3 block text-[1.0625rem] leading-snug font-normal tracking-normal text-text-secondary italic">
                  {c.metricLabel}
                </span>
              </p>
              <p className="max-w-[34rem] text-[1.125rem] leading-[1.55] text-text-secondary md:pt-[0.9rem]">{c.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export interface OfferLink {
  label: string;
  href: string;
  note: string;
}

export function PracticePassage({
  capabilities,
  proof,
  offers,
}: {
  capabilities: Strings['capabilities'];
  proof: Strings['proof'];
  offers: OfferLink[];
}) {
  return (
    <div className="flex flex-col gap-24 md:gap-28">
      <Passage id="practice" note={capabilities.eyebrow}>
        {/* Run-in paragraphs: the group name leads, its contents follow as a
            sentence. Reads as prose, scans as a list. */}
        <div className="flex max-w-[46rem] flex-col gap-5">
          {capabilities.categories.map((cat) => (
            <p key={cat.title} className="text-[1.25rem] leading-[1.5] text-text-secondary md:text-[1.375rem]">
              <span className="font-semibold text-foreground">{cat.title}.</span> {cat.items.join(', ')}.
            </p>
          ))}
        </div>
      </Passage>

      <Passage id="offers" note={capabilities.offersLabel}>
        <ul className="flex flex-col gap-8">
          {offers.map((offer) => (
            <li key={offer.href} className="max-w-[46rem]">
              <a
                href={offer.href}
                className="pencil-link font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.02em]"
              >
                {offer.label}
              </a>
              <p className="mt-2 text-[1.125rem] text-muted-foreground italic">{offer.note}</p>
            </li>
          ))}
        </ul>
      </Passage>

      <Passage id="engagement" note={proof.engagementLabel}>
        <div className="grid max-w-[60rem] grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          {proof.engagements.map((e) => (
            <div key={e.model}>
              <h3 className="font-display text-[2rem] leading-none font-medium tracking-[-0.02em] text-foreground">{e.model}</h3>
              <p className="mt-1 text-[1rem] text-primary italic">{e.billing}</p>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-text-secondary">{e.description}</p>
            </div>
          ))}
        </div>
      </Passage>
    </div>
  );
}

export function PreviouslyPassage({ logos, locale }: { logos: Strings['logos']; locale: Locale }) {
  const list = new Intl.ListFormat(locale === 'de-de' ? 'de' : 'en', { style: 'long', type: 'conjunction' }).format(
    logos.previouslyAt,
  );
  return (
    <Passage id="previously" note={logos.previouslyAtLabel}>
      <p className="max-w-[52rem] font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] tracking-[-0.02em] text-foreground">
        {list}.
      </p>
    </Passage>
  );
}

export interface WritingItem {
  title: string;
  abstract: string;
  categoryLabel: string;
  publishedAt: Date;
  href: string;
}

export function WritingPassage({
  strings,
  articles,
  locale,
  viewAllHref,
  totalCount,
}: {
  strings: Strings['featuredArticles'];
  articles: WritingItem[];
  locale: Locale;
  viewAllHref: string;
  totalCount: number;
}) {
  if (articles.length === 0) return null;
  const dateFormat = new Intl.DateTimeFormat(locale === 'de-de' ? 'de-DE' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return (
    <Passage id="writing" note={strings.label}>
      <ul className="flex max-w-[46rem] flex-col gap-12">
        {articles.map((a) => (
          <li key={a.href}>
            <p className="text-[0.9375rem] text-muted-foreground italic">
              {a.categoryLabel}, <time dateTime={a.publishedAt.toISOString().slice(0, 10)}>{dateFormat.format(a.publishedAt)}</time>
            </p>
            <h3 className="mt-1 font-display text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.02em]">
              <a href={a.href} className="text-foreground no-underline hover:text-primary">
                {a.title}
              </a>
            </h3>
            <p className="mt-3 line-clamp-3 text-[1.125rem] leading-[1.55] text-text-secondary">{a.abstract}</p>
          </li>
        ))}
      </ul>
      <p className="mt-12">
        <a href={viewAllHref} className="pencil-link text-[1.25rem]">
          {strings.viewAllLabel} ({totalCount})
        </a>
      </p>
    </Passage>
  );
}
