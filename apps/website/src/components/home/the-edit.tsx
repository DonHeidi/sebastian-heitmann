import type { CSSProperties } from 'react';
import type { Strings } from '@/i18n/types';
import { MarginNote, Struck } from '../pencil';

export interface TheEditProps {
  hero: Strings['hero'];
  contactHref: string;
  photo: { src: string; width: number; height: number };
}

/*
 * The opening of the manuscript, and the site's one act of boldness: the
 * default consultancy paragraph, typed, cut line by line in blue pencil; the
 * thesis standing beneath it in ink. The strike draws once on load (CSS only;
 * already drawn with reduced motion). The draft is decorative for assistive
 * technology, which gets `draftSummary` instead.
 */
export function TheEdit({ hero, contactHref, photo }: TheEditProps) {
  const thesis = hero.pitchLead.split(/(?<=\.)\s+/);
  const strikeStart = 0.35;
  const strikeStep = 0.42;
  const noteDelay = strikeStart + hero.draft.length * strikeStep + 0.1;

  const facts = [hero.role.value, hero.focus.value, hero.experience.value, hero.projects.value];

  return (
    <section aria-labelledby="thesis" className="pt-14 md:pt-20 lg:pt-24">
      {/* The draft and the note that cuts it */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="order-2 lg:order-1 lg:pt-1">
          <MarginNote
            as="p"
            className="max-w-[13rem] text-[1.375rem]"
          >
            <span style={{ '--d': `${noteDelay}s` } as CSSProperties} className="pencil-after inline-block">
              {hero.draftNote}
            </span>
          </MarginNote>
        </div>
        <div className="order-1 lg:order-2">
          <p className="sr-only">{hero.draftSummary}</p>
          <p
            aria-hidden="true"
            className="max-w-[46rem] font-mono text-[0.9375rem] leading-[1.75] text-graphite md:text-[1.0625rem]"
          >
            {hero.draft.map((sentence, i) => (
              // On small screens the third sentence is dropped: two struck
              // sentences make the point without ten lines of grey.
              <span key={i} className={i > 1 ? 'hidden md:inline' : undefined}>
                <Struck delay={strikeStart + i * strikeStep}>{sentence}</Struck>{' '}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* What stands */}
      <h1
        id="thesis"
        className="mt-12 font-display text-[clamp(3.25rem,7.4vw,8rem)] leading-[0.92] font-medium tracking-[-0.035em] text-foreground md:mt-16 lg:-ml-[0.06em]"
        style={{ fontVariationSettings: '"opsz" 72' }}
      >
        {thesis.map((line, i) => (
          // Second line steps in to the text column: the thesis crosses the
          // margin, the answer stands where the writing stands.
          <span key={i} className={i > 0 ? 'mt-[0.12em] block lg:mt-0 lg:pl-[calc(13rem+3rem)] xl:pl-[calc(15rem+3rem)]' : 'block'}>
            {line}
          </span>
        ))}
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="order-2 flex items-start gap-5 lg:order-1 lg:flex-col lg:gap-4">
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={hero.photoAlt}
            className="h-24 w-24 shrink-0 object-cover [filter:var(--v8-photo-filter)] lg:h-32 lg:w-32"
          />
          <ul className="flex flex-col text-[0.9375rem] leading-[1.45] text-muted-foreground">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
            <li className="text-primary italic">{hero.status.value}</li>
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <p className="max-w-[38rem] text-[1.25rem] leading-[1.55] text-foreground md:text-[1.4375rem]">
            <span className="sr-only">{hero.firstName} {hero.lastName}. </span>
            {hero.pitch}
          </p>
          <p className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a href={contactHref} className="pencil-link font-display text-[1.75rem] leading-tight font-medium tracking-[-0.015em] md:text-[2rem]">
              {hero.cta}
            </a>
            <span className="text-[1rem] text-muted-foreground italic">{hero.ctaNote}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
