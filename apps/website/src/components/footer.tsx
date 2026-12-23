import { SiBluesky, SiGithub } from '@icons-pack/react-simple-icons';
import { LinkedInIcon } from './social-icons';
import type { Strings } from '@/i18n/types';

export interface FooterProps {
  footer: Strings['footer'];
  privacyHref: string;
  imprintHref: string;
}

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sebastian-heitmann/', icon: <LinkedInIcon size={15} /> },
  { label: 'GitHub', href: 'https://github.com/DonHeidi', icon: <SiGithub size={15} color="currentColor" /> },
  { label: 'Bluesky', href: 'https://bsky.app/profile/e2e-developer.bsky.social', icon: <SiBluesky size={15} color="currentColor" /> },
];

// The last line of the manuscript: plain, small, out of the way.
export function Footer({ footer, privacyHref, imprintHref }: FooterProps) {
  return (
    <footer className="mx-auto mt-24 w-full max-w-[80rem] px-6 pt-8 pb-10 md:px-10 lg:px-16">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 text-[0.9375rem] text-muted-foreground">
        <span>{footer.copyright}</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={privacyHref} className="text-muted-foreground no-underline hover:text-primary">
            {footer.privacyLabel}
          </a>
          <a href={imprintHref} className="text-muted-foreground no-underline hover:text-primary">
            {footer.imprintLabel}
          </a>
          <span className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex items-center p-1 text-muted-foreground no-underline hover:text-primary"
              >
                {s.icon}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
