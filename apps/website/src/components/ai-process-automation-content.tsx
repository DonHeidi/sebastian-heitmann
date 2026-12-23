import { Fragment } from 'react';
import type { Strings } from '@/i18n/types';
import { cn } from '@/lib/utils';
import { Circled, Sheet } from './pencil';
import { Action, Items, Price, Prose, Section, ServiceOpening, Stack, Standing, SubNote } from './service/kit';

export interface AiProcessAutomationContentProps {
  content: Strings['aiProcessAutomation'];
}

// In the hero flow (incoming work, AI, human decision, your systems) the
// pencil circles the human decision: the judgment is the product.
const JUDGMENT_STEP = 2;

export function AiProcessAutomationContent({ content }: AiProcessAutomationContentProps) {
  const c = content;
  return (
    <Sheet>
      <ServiceOpening note={c.hero.eyebrow} headline={c.hero.headline} subline={c.hero.subline}>
        <ol className="mb-12 flex flex-wrap items-baseline gap-x-3 gap-y-3 text-[1.25rem] text-foreground md:text-[1.375rem]">
          {c.hero.flow.map((label, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <li aria-hidden="true" className="text-primary">
                  →
                </li>
              )}
              <li>
                {i === JUDGMENT_STEP ? (
                  <Circled variant={1}>
                    <span className="px-[0.2em] italic">{label}</span>
                  </Circled>
                ) : (
                  label
                )}
              </li>
            </Fragment>
          ))}
        </ol>
        <Action href="#contact">{c.hero.cta}</Action>
      </ServiceOpening>

      <div className="mt-32 md:mt-40">
        <Stack>
          <Section id="approach" note={c.approach.eyebrow} headline={c.approach.headline}>
            <Prose paragraphs={c.approach.body} />
          </Section>

          <Section id="offerings" note={c.offerings.eyebrow} headline={c.offerings.headline}>
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 xl:grid-cols-3">
              {c.offerings.items.map((o, i) => (
                <article key={o.name} className="flex flex-col">
                  <h3 className="font-display text-[2rem] leading-[1.05] font-medium tracking-[-0.02em] text-foreground">{o.name}</h3>
                  <p className="mt-1 text-[1.0625rem] text-primary italic">{o.tagline}</p>
                  <div className="mt-5 mb-6">
                    <Price variant={i}>{o.price}</Price>
                  </div>
                  <div className="flex flex-col gap-3">
                    {o.description.map((p, di) => (
                      <p key={di} className="text-[1.0625rem] leading-[1.6] text-text-secondary">
                        {p}
                      </p>
                    ))}
                  </div>
                  <p className="mt-6">
                    <a href={`#offering-details-${i + 1}`} className="pencil-link text-[1.0625rem]">
                      {c.offerings.details.linkLabel}
                    </a>
                  </p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="details" note={c.offerings.details.eyebrow} headline={c.offerings.details.headline}>
            <div className="flex flex-col gap-20">
              {c.offerings.items.map((o) => (
                <article
                  key={o.name}
                  id={`offering-details-${c.offerings.items.indexOf(o) + 1}`}
                  className="scroll-mt-8"
                >
                  <h3 className="flex flex-wrap items-baseline gap-x-5 font-display text-[1.875rem] leading-tight font-medium tracking-[-0.02em] text-foreground">
                    {o.name}
                    <span className="text-[1.125rem] font-normal tracking-normal text-primary italic">{o.price}</span>
                  </h3>
                  <div className="mt-6 grid max-w-[64rem] grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                    <div>
                      <SubNote as="h4">{o.scopeLabel}</SubNote>
                      <Items items={o.scope} />
                    </div>
                    <div>
                      <SubNote as="h4">{o.outcomeLabel}</SubNote>
                      <p className="text-[1.125rem] leading-[1.55] text-foreground">{o.outcomeIntro}</p>
                      {o.outcomes && <Items items={o.outcomes} className="mt-3" />}
                    </div>
                  </div>
                  {o.priceNote && (
                    <p className="mt-6 max-w-[40rem] text-[1rem] leading-[1.6] text-muted-foreground italic">{o.priceNote}</p>
                  )}
                </article>
              ))}
            </div>
          </Section>

          <Section id="example" note={c.example.eyebrow} headline={c.example.headline}>
            <Prose paragraphs={[c.example.intro]} large />
            {/* The parts of the system, as they would be typed in a spec */}
            <ul className="my-10 grid max-w-[56rem] grid-cols-1 gap-x-10 gap-y-2 font-mono text-[0.9375rem] leading-[1.6] text-text-secondary md:grid-cols-2">
              {c.example.components.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Prose paragraphs={c.example.body} />
            <p className="mt-10">
              <Action href={c.example.linkHref} external>
                {c.example.linkLabel}
              </Action>
            </p>
          </Section>

          <Section id="use-cases" note={c.useCases.eyebrow} headline={c.useCases.headline}>
            <Prose paragraphs={[c.useCases.intro]} className="mb-8" />
            <Items items={c.useCases.items} />
            <div className="mt-10">
              <Standing>{c.useCases.closing}</Standing>
            </div>
          </Section>

          <Section id="process" note={c.process.eyebrow} headline={c.process.headline}>
            {/* A real sequence, so it is numbered */}
            <ol className="flex max-w-[46rem] flex-col gap-8">
              {c.process.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
                  <span aria-hidden="true" className="font-display text-[1.75rem] leading-none text-primary italic">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.25rem] leading-snug font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1.5 text-[1.0625rem] leading-[1.6] text-text-secondary">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="evolution" note={c.evolution.eyebrow} headline={c.evolution.headline}>
            <Prose paragraphs={[c.evolution.intro]} className="mb-8" />
            <Items items={c.evolution.items} />
            <div className="mt-10">
              <Standing>{c.evolution.closing}</Standing>
            </div>
          </Section>

          <Section id="next" headline={c.cta.headline}>
            <Prose paragraphs={[c.cta.body]} large />
            <Items items={c.cta.bullets} className={cn('mt-8')} />
            <p className="mt-8 max-w-[40rem] text-[1.125rem] leading-[1.6] text-text-secondary">{c.cta.closing}</p>
            <p className="mt-10">
              <Action href="#contact">{c.hero.cta}</Action>
            </p>
          </Section>
        </Stack>
      </div>
    </Sheet>
  );
}
