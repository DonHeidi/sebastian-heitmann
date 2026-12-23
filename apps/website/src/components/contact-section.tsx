import type { ReactNode } from 'react';
import type { Strings } from '@/i18n/types';
import { Sheet } from './pencil';

export interface ContactSectionProps {
  contact: Pick<Strings['contact'], 'headline' | 'intro'>;
  /**
   * The contact form (contact-form.astro), rendered by the calling `.astro`
   * page and passed in as children: a React component cannot render an
   * .astro component (same pattern as Navigation/ThemeToggle).
   */
  children?: ReactNode;
}

/*
 * The one raised surface on the site: a fresh sheet for the visitor to write
 * on, laid over the manuscript. Shared by the home page and the service pages.
 */
export function ContactSection({ contact, children }: ContactSectionProps) {
  return (
    <Sheet className="mt-28 scroll-mt-8 md:mt-36" as="div">
      <section
        id="contact"
        aria-labelledby="contact-headline"
        className="grid scroll-mt-8 grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]"
      >
        <div className="hidden lg:block" aria-hidden="true" />
        <div className="bg-surface px-6 py-10 shadow-[0_1px_0_var(--v8-border),0_18px_40px_-28px_rgba(0,0,0,0.35)] sm:px-10 md:px-14 md:py-14 dark:shadow-[0_1px_0_var(--v8-border)]">
          <h2
            id="contact-headline"
            className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.025em] text-foreground"
          >
            {contact.headline.replace(/\n/g, ' ')}
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.1875rem] leading-[1.55] text-text-secondary">{contact.intro}</p>
          <div className="mt-10 max-w-[40rem]">{children}</div>
        </div>
      </section>
    </Sheet>
  );
}
