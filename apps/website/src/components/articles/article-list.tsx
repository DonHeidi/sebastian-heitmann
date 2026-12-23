import type { Locale } from '@/i18n/utils';
import { MarginNote, Sheet } from '../pencil';
import { marginGrid } from '../service/kit';

export interface ArticleListItem {
  title: string;
  abstract: string;
  categoryLabel: string;
  publishedAt: Date;
  href: string;
  imageSrc?: string;
}

function Entry({ a, dateFormat, level = 2 }: { a: ArticleListItem; dateFormat: Intl.DateTimeFormat; level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <li className={`${marginGrid} gap-y-2`}>
      <p className="text-[1rem] leading-snug text-muted-foreground italic lg:pt-[0.55rem]">
        <time dateTime={a.publishedAt.toISOString().slice(0, 10)}>{dateFormat.format(a.publishedAt)}</time>
        <span className="block">{a.categoryLabel}</span>
      </p>
      <div className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-[minmax(0,1fr)_10rem]">
        <div className="max-w-[44rem]">
          <Heading className="font-display text-[clamp(1.75rem,3vw,2.375rem)] leading-[1.1] font-medium tracking-[-0.02em]">
            <a href={a.href} className="text-foreground no-underline hover:text-primary">
              {a.title}
            </a>
          </Heading>
          <p className="mt-3 line-clamp-3 text-[1.125rem] leading-[1.55] text-text-secondary">{a.abstract}</p>
        </div>
        {a.imageSrc && (
          <img
            src={a.imageSrc}
            alt=""
            width={320}
            height={240}
            loading="lazy"
            decoding="async"
            className="hidden aspect-[4/3] w-40 object-cover [filter:var(--v8-photo-filter)] md:block"
          />
        )}
      </div>
    </li>
  );
}

export function ArticleList({
  locale,
  note,
  title,
  articles,
  servicesLabel,
  services,
}: {
  locale: Locale;
  note: string;
  title: string;
  articles: ArticleListItem[];
  servicesLabel: string;
  services: ArticleListItem[];
}) {
  const dateFormat = new Intl.DateTimeFormat(locale === 'de-de' ? 'de-DE' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return (
    <Sheet>
      <header className={`${marginGrid} gap-y-4 pt-14 md:pt-20 lg:pt-24`}>
        <MarginNote as="p" className="text-[1.375rem] lg:pt-[1rem]">
          {note}
        </MarginNote>
        <h1
          className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.035em] text-foreground"
          style={{ fontVariationSettings: '"opsz" 72' }}
        >
          {title}
        </h1>
      </header>
      <ul className="mt-20 flex flex-col gap-14 md:mt-24 md:gap-16">
        {articles.map((a) => (
          <Entry key={a.href} a={a} dateFormat={dateFormat} />
        ))}
      </ul>
      {services.length > 0 && (
        <section aria-labelledby="services-note" className="mt-28 md:mt-36">
          <div className={marginGrid}>
            <MarginNote id="services-note" className="mb-10">
              {servicesLabel}
            </MarginNote>
          </div>
          <ul className="flex flex-col gap-14">
            {services.map((a) => (
              <Entry key={a.href} a={a} dateFormat={dateFormat} level={3} />
            ))}
          </ul>
        </section>
      )}
    </Sheet>
  );
}
