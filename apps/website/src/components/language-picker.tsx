import { cn } from '@/lib/utils';

export interface LanguagePickerLink {
  code: string;
  label: string;
  href: string;
  active: boolean;
}

export interface LanguagePickerProps {
  links: LanguagePickerLink[];
  label: string;
}

// Static component — no hydration needed. The only client-side behavior the
// old navigation.astro attached was "remember the manually-picked locale so
// the first-visit redirect script in Layout.astro doesn't fire again";
// that's a one-line side effect with no reactive state, so it ships as a
// plain inline <script> in the static HTML output instead of promoting this
// to a React island.
export function LanguagePicker({ links, label }: LanguagePickerProps) {
  return (
    <div className="flex items-baseline gap-2 text-[0.9375rem]" role="navigation" aria-label={label}>
      {links.map((link) => (
        <a
          key={link.code}
          lang={link.code === 'de-de' ? 'de' : 'en'}
          className={cn(
            'px-0.5 no-underline transition-colors',
            link.active ? 'pencil-link text-foreground' : 'text-muted-foreground hover:text-primary'
          )}
          href={link.href}
          data-lang-link
          data-locale={link.code}
          aria-current={link.active ? 'page' : undefined}
        >
          {link.label}
        </a>
      ))}
      <script
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html:
            "document.querySelectorAll('[data-lang-link]').forEach(function(el){el.addEventListener('click',function(){var locale=el.getAttribute('data-locale');if(locale){localStorage.setItem('locale',locale);}});});",
        }}
      />
    </div>
  );
}
