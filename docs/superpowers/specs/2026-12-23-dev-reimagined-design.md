# sebastian-heitmann.dev reimagined: Blue Pencil

**Date:** 2026-12-23
**Status:** Implemented on `feat/dev-reimagined`
**Scope:** `apps/website` identity and composition, both locales. `.rocks` is untouched.

## The business, read cold

Sebastian sells judgment. The homepage thesis, settled on 2026-08-07, is
"Output is cheap now. Outcomes are not.": AI made producing software easy;
deciding what to build, judging what is good and carrying it into production did
not get easier. The articles make the same argument at length. He calls himself
"unconventionally effective", and his path backs that up: three unfinished
degrees, an apprenticeship finished in 16 months instead of 36, agency and
consultancy work, a sabbatical he writes about openly, and now one role that
used to be three (developer, project manager, consultant). The tone of the
existing copy is candid and anti-funnel ("No funnel. I read every message.").

What has to survive any redesign: the thesis, the offer (AI-powered products and
processes, prototype to production), the five results with their figures, the
four situations to reach out in, the three engagement models, the three focused
service pages, the writing, the contact form, both locales and the legal pages.

What can go: the template sequence (hero with a stat column, logo strip,
capability grid, cards), the label chrome (mono all-caps eyebrows on every
block), and the v8-asterisk look itself. That look (warm cream with a serif and
a terracotta accent, near-black with vermilion) is exactly where generated
design clusters, which is the opposite of the thesis.

## Three concepts

### A. Blue Pencil (chosen)

To blue-pencil a text is to edit it by cutting. Editors used a blue pencil
because its marks would not reproduce in print: the edit is the invisible
labour that decides what ships. That is Sebastian's job description, and it is
the thesis made visible. Output is the typed manuscript; outcome is what
survives the pencil.

The site is a manuscript under edit. The hero is a paragraph of the default
consultancy copy every AI produces, typed in grey, struck through by hand in
blue pencil, with his thesis standing in black beneath it. The structure of
every page lives in the margin, as pencil notes, instead of in eyebrow labels.
Figures that matter get circled. Links are underlined by the pencil. The 404
page is a URL that was cut.

### B. Fidelity gradient

Prototype to production as scroll: the page opens as a pencil wireframe and
becomes more finished as you descend, until the contact form at the bottom is
fully rendered. Literal and memorable, but the first screen a buyer sees looks
unfinished, the joke runs out after one scroll, and it is hard to make
accessible in both themes. Rejected: it illustrates the process, not the
judgment that is actually being sold.

### C. Almanac

The unconventional path as the identity: a personal almanac of a technologist
from Tostedt near Hamburg, with seasons, field notes and the sabbatical in the
open. Warm and specific, but it moves the person ahead of the offer, overlaps
with what `.rocks` is for (the portfolio and the person), and the buyer, a DACH
SME deciding whether to hand over an AI initiative, learns too slowly what is
on offer. Rejected on relevance.

### Why A

It is the only one of the three that comes from the business's own argument
rather than from a style. It could not be moved to another consultancy by
swapping the logo: the struck paragraph is the competition's copy, and the
standing line is his. It gives the visuals one memorable act (the strike) and
keeps everything else quiet, which matches the feedback that visuals, not
clever copy, should carry the story.

## Identity

**Name:** Blue Pencil. It replaces v8-asterisk on `.dev`. The CSS custom
properties keep their `--v8-*` names as plumbing so the remaining pages pick up
the new values without a rename; the asterisk mark is gone.

**Colour.** Paper is cool and neutral, never cream; the dark theme is carbon
paper, a blue-black, because carbon copies are the other half of a typed
manuscript. One colour of mark, the pencil.

| Token | Light (paper) | Dark (carbon) | Role |
|-------|---------------|---------------|------|
| paper | `#F3F4F1` | `#0D1120` | background |
| ink | `#000000` | `#ECEEF4` | text that stands |
| graphite | `#7E827D` | `#5E6479` | typed output, the draft |
| pencil | `#1A3BD1` | `#8CA0FF` | every mark, link and focus |
| sheet | `#FFFFFF` | `#141A2C` | the form and raised surfaces |

**Type.** Newsreader (variable, optical sizes 6 to 72) carries the voice at
every size: display at opsz 72, body at text sizes with a generous 1.55 line
height. IBM Plex Mono is reserved for one meaning: machine output, the typed
draft that gets cut. No all-caps labels anywhere; margin notes are Newsreader
italic in pencil blue.

**Layout.** A manuscript sheet with a working margin. On wide screens a text
column holds what stands and a right-hand margin column holds the pencil notes
(section names, tags, asides). Left aligned, ragged right. Below 1024px the
margin notes move inline above their paragraph. No cards, no rounded corners,
no hairline-rule newspaper columns.

**Marks** (hand-drawn SVG, pencil-textured):
- *strike*: the cut, used on the draft paragraph and the 404 URL
- *circle*: what matters, used on result figures
- *underline*: links and the call to action
- *caret*: the insertion point of the thesis

Strikes and underlines are background images on inline elements with
`box-decoration-break: clone`, so they follow wrapped lines at any viewport.

**Motion.** One orchestrated moment: on load the pencil strikes the draft line
by line, then the margin note appears. Everything else is still. With reduced
motion the page loads already edited. No scroll reveals.

## Home page composition

1. Masthead: name and role as a manuscript header; links to writing, CV,
   contact; language and theme.
2. The edit: struck draft, the thesis, the pitch, the photo and the facts
   (role, focus, experience, projects, availability) in the margin, the call to
   action.
3. When to reach out: the four situations.
4. Results: the five cases, each figure circled, the tag as a margin note.
5. What I do: the four capability groups as run-in paragraphs, the three
   focused service pages, the three engagement models.
6. Previously at: named in a sentence rather than a logo strip.
7. Writing: the three featured articles.
8. Contact: the form, unchanged in behaviour.

Service pages, articles, the CV screen view, legal pages and 404 adopt the
masthead, footer, tokens and marks. The CV print stylesheet is unchanged.

## Constraints kept

- No React on the client; the strike animation is CSS only.
- Components take strings as props; new copy lives in both locale files.
- The struck draft is decorative: `aria-hidden`, with a screen-reader sentence
  saying what was cut.
- Contrast: ink and pencil pass AA for body text in both themes; graphite is
  only used for decorative or large text.
- Facts are unchanged.
