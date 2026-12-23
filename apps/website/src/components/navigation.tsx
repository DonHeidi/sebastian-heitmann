import type { ReactNode } from 'react';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales, localeConfig, type Locale } from '../i18n/utils';
import type { Strings } from '../i18n/types';
import { LanguagePicker } from './language-picker';

export interface NavigationProps {
  nav: Strings['nav'];
  languagePicker: Strings['languagePicker'];
  locale: Locale;
  /** Raw `Astro.url.pathname` — still locale-prefixed; stripped internally. */
  currentPath: string;
  /**
   * The theme toggle (theme-toggle.astro), rendered by the calling .astro
   * page. A React component cannot render an .astro component, so the page
   * renders `<Navigation ...><ThemeToggle .../></Navigation>` and this
   * component places the already-rendered static HTML via `children`.
   */
  children?: ReactNode;
}

// Asymmetric route mapping for pages with different slugs per locale.
const routeMap: Record<string, Record<string, string>> = {
  '/web-entwicklung': { 'en-us': '/web-development', 'de-de': '/web-entwicklung' },
  '/web-development': { 'en-us': '/web-development', 'de-de': '/web-entwicklung' },
  '/technical-project-management': {
    'en-us': '/technical-project-management',
    'de-de': '/technisches-projektmanagement',
  },
  '/technisches-projektmanagement': {
    'en-us': '/technical-project-management',
    'de-de': '/technisches-projektmanagement',
  },
  '/ai-process-automation': {
    'en-us': '/ai-process-automation',
    'de-de': '/ki-prozess-automation',
  },
  '/ki-prozess-automation': {
    'en-us': '/ai-process-automation',
    'de-de': '/ki-prozess-automation',
  },
};

function getPagePathForLocale(rawPagePath: string, loc: Locale): string {
  const mapping = routeMap[rawPagePath];
  if (mapping && mapping[loc]) return mapping[loc];
  return rawPagePath;
}

export function Navigation({ nav, languagePicker, locale, currentPath, children }: NavigationProps) {
  const rawPagePath = currentPath.replace(/^\/(de-de|en-us)(\/|$)/, '/').replace(/\/$/, '') || '/';

  const languageLinks = locales.map((loc) => ({
    code: loc,
    label: localeConfig[loc].label,
    href: getRelativeLocaleUrl(loc, getPagePathForLocale(rawPagePath, loc)),
    active: loc === locale,
  }));

  const home = getRelativeLocaleUrl(locale, '/');
  const links = [
    { label: nav.writingLabel, href: getRelativeLocaleUrl(locale, 'articles'), current: rawPagePath.startsWith('/articles') },
    { label: nav.cvLabel, href: getRelativeLocaleUrl(locale, 'cv'), current: rawPagePath === '/cv' },
    { label: nav.cta, href: `${home}#contact`, current: false },
  ];

  // The masthead of the manuscript: who wrote it, on the left; where to go,
  // on the right. Plain words, no buttons: the pencil underline marks the
  // page you are on and answers hover.
  return (
    <header className="mx-auto flex w-full max-w-[80rem] flex-wrap items-baseline justify-between gap-x-10 gap-y-4 px-6 pt-6 pb-4 md:px-10 md:pt-9 lg:px-16">
      <a href={home} className="group flex flex-col leading-tight no-underline">
        <span className="font-display text-[1.1875rem] font-semibold tracking-[-0.01em] text-foreground group-hover:text-primary">
          Sebastian Heitmann
        </span>
        <span className="font-display text-[0.9375rem] text-muted-foreground italic">{nav.roleLine}</span>
      </a>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <nav aria-label={nav.primaryLabel}>
          <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[1.0625rem]">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className={link.current ? 'pencil-link' : 'text-foreground no-underline hover:text-primary'}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <LanguagePicker links={languageLinks} label={languagePicker.label} />
          {children}
        </div>
      </div>
    </header>
  );
}
