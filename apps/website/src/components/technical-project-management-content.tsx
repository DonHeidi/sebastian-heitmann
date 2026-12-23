import type { Strings } from '@/i18n/types';
import { Sheet } from './pencil';
import { Action, Comparison, Faq, Items, Prose, Scope, Section, ServiceOpening, Stack, Standing, SubNote } from './service/kit';

export interface TechnicalProjectManagementContentProps {
  content: Strings['technicalProjectManagement'];
}

export function TechnicalProjectManagementContent({ content }: TechnicalProjectManagementContentProps) {
  const c = content;
  return (
    <Sheet>
      <ServiceOpening note={c.hero.eyebrow} headline={c.hero.headline} subline={c.hero.subline}>
        <p className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
          <Action href="#contact">{c.hero.cta}</Action>
          <a href="#situations" className="text-[1.125rem] text-muted-foreground no-underline hover:text-primary">
            {c.hero.ctaSecondary}
          </a>
        </p>
      </ServiceOpening>

      <div className="mt-32 md:mt-40">
        <Stack>
          <Section id="definition" note={c.definition.eyebrow} headline={c.definition.headline}>
            <Prose paragraphs={[c.definition.intro]} large />
            <div className="mt-10 grid max-w-[60rem] grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              <Items items={c.definition.includes} />
              <div>
                <SubNote>{c.definition.notLabel}</SubNote>
                <Items items={c.definition.notItems} struck />
              </div>
            </div>
          </Section>

          <Section id="situations" note={c.situations.eyebrow} headline={c.situations.headline}>
            <ul className="flex max-w-[48rem] flex-col gap-10">
              {c.situations.items.map((item) => (
                <li key={item.name}>
                  <h3 className="font-display text-[1.75rem] leading-tight font-medium tracking-[-0.015em] text-foreground">{item.name}</h3>
                  <p className="mt-1 text-[1.0625rem] text-primary italic">{item.audience}</p>
                  <p className="mt-3 max-w-[40rem] text-[1.125rem] leading-[1.6] text-text-secondary">{item.summary}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="approach" note={c.approach.eyebrow} headline={c.approach.headline}>
            <Prose paragraphs={c.approach.body} />
            <div className="mt-10">
              <Standing>{c.approach.hybrid}</Standing>
            </div>
          </Section>

          <Section id="services" note={c.services.eyebrow} headline={c.services.headline}>
            <div className="grid max-w-[60rem] grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
              {c.services.categories.map((cat) => (
                <div key={cat.title}>
                  <h3 className="text-[1.25rem] font-semibold text-foreground">{cat.title}</h3>
                  <p className="mt-2 text-[1.0625rem] leading-[1.6] text-text-secondary">{cat.description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="comparison" note={c.comparison.eyebrow} headline={c.comparison.headline}>
            <Comparison headers={c.comparison.columnHeaders} rows={c.comparison.rows} ownIndex={0} caption={c.comparison.headline} />
            <div className="mt-10">
              <Standing>{c.comparison.closing}</Standing>
            </div>
          </Section>

          <Section id="scope" note={c.scope.eyebrow} headline={c.scope.headline}>
            <Prose paragraphs={[c.scope.intro]} className="mb-10" />
            <Scope
              includedLabel={c.scope.includedLabel}
              included={c.scope.included}
              notIncludedLabel={c.scope.notIncludedLabel}
              notIncluded={c.scope.notIncluded}
            />
            <p className="mt-10 max-w-[40rem] text-[1.0625rem] leading-[1.6] text-muted-foreground italic">{c.scope.billingNote}</p>
          </Section>

          <Section id="faq" note={c.faq.eyebrow}>
            <Faq items={c.faq.items} />
          </Section>
        </Stack>
      </div>
    </Sheet>
  );
}
