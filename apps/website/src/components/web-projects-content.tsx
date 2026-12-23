import type { Strings } from '@/i18n/types';
import { Sheet } from './pencil';
import { Action, Comparison, Faq, Items, Price, Prose, Scope, Section, ServiceOpening, Stack, Standing, SubNote } from './service/kit';

export interface WebProjectsContentProps {
  content: Strings['webProjects'];
  homeUrl: string;
}

export function WebProjectsContent({ content, homeUrl }: WebProjectsContentProps) {
  const c = content;
  return (
    <Sheet>
      <ServiceOpening note={c.hero.eyebrow} headline={c.hero.headline} subline={c.hero.subline}>
        <Action href="#contact">{c.hero.cta}</Action>
      </ServiceOpening>

      <div className="mt-32 md:mt-40">
        <Stack>
          <Section id="what-counts" note={c.problem.eyebrow} headline={c.problem.intro}>
            <ul className="flex max-w-[44rem] flex-col gap-5">
              {c.problem.items.map((item) => (
                <li key={item} className="text-[1.25rem] leading-[1.5] text-foreground md:text-[1.375rem]">
                  {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="approach" note={c.approach.eyebrow} headline={c.approach.headline}>
            <Prose paragraphs={c.approach.body} />
            <p className="mt-10">
              <Action href="#contact">{c.hero.cta}</Action>
            </p>
          </Section>

          <Section id="comparison" note={c.comparison.eyebrow} headline={c.comparison.headline}>
            <Comparison headers={c.comparison.columnHeaders} rows={c.comparison.rows} ownIndex={2} caption={c.comparison.headline} />
          </Section>

          <Section id="ai" note={c.ai.eyebrow} headline={c.ai.headline}>
            <Prose paragraphs={[c.ai.intro]} className="mb-10" />
            <div className="grid max-w-[60rem] grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              <div>
                <SubNote>{c.ai.doesLabel}</SubNote>
                <Items items={c.ai.does} />
              </div>
              <div>
                <SubNote>{c.ai.doesNotLabel}</SubNote>
                <Items items={c.ai.doesNot} />
              </div>
            </div>
            <div className="mt-10">
              <Standing>{c.ai.closing}</Standing>
            </div>
          </Section>

          <Section id="packages" note={c.packages.eyebrow} headline={c.packages.headline}>
            <Prose paragraphs={[c.packages.intro]} className="mb-12" />
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 xl:grid-cols-3">
              {c.packages.items.map((p, i) => (
                <article key={p.name} className="flex flex-col">
                  <h3 className="font-display text-[2.25rem] leading-none font-medium tracking-[-0.02em] text-foreground">{p.name}</h3>
                  <div className="mt-5 mb-5">
                    <Price variant={i}>{p.price}</Price>
                  </div>
                  <p className="text-[1.0625rem] leading-[1.55] text-text-secondary italic">{p.audience}</p>
                  <ul className="mt-5 flex flex-col gap-2 text-[1.0625rem] leading-[1.5] text-foreground">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[1rem] text-primary italic">{p.delivery}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="addons" note={c.addons.eyebrow} headline={c.addons.headline}>
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
              {c.addons.items.map((a) => (
                <article key={a.name} className="max-w-[30rem]">
                  <h3 className="flex flex-wrap items-baseline gap-x-4 font-display text-[1.625rem] leading-tight font-medium tracking-[-0.015em] text-foreground">
                    {a.name}
                    {a.price && <span className="text-[1.125rem] font-normal tracking-normal text-primary italic">{a.price}</span>}
                  </h3>
                  <p className="mt-2 text-[1.0625rem] leading-[1.55] text-text-secondary">{a.description}</p>
                  <ul className="mt-3 flex flex-col gap-1 text-[1rem] leading-[1.5] text-foreground">
                    {a.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-10 max-w-[40rem] text-[1.0625rem] leading-[1.6] text-muted-foreground italic">{c.addons.supportNote}</p>
          </Section>

          <Section id="scope" note={c.scope.eyebrow} headline={c.scope.headline}>
            <Scope
              includedLabel={c.scope.includedLabel}
              included={c.scope.included}
              notIncludedLabel={c.scope.notIncludedLabel}
              notIncluded={c.scope.notIncluded}
            />
          </Section>

          <Section id="consulting" note={c.consulting.eyebrow} headline={c.consulting.headline}>
            <Prose paragraphs={c.consulting.body} />
            <p className="mt-10">
              <Action href={homeUrl}>{c.consulting.cta}</Action>
            </p>
          </Section>

          <Section id="faq" note={c.faq.eyebrow}>
            <Faq items={c.faq.items} />
          </Section>

          <Section id="next" headline={c.cta.headline}>
            <Prose paragraphs={[c.cta.body]} large />
            <p className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <Action href="#contact">{c.cta.button}</Action>
              <span className="text-[1rem] text-muted-foreground italic">{c.cta.note}</span>
            </p>
          </Section>
        </Stack>
      </div>
    </Sheet>
  );
}
