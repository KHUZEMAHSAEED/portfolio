# Portfolio redesign report

December 2026. Next.js 16, React 19 and plain CSS are unchanged, and no dependencies were added.

## Problems found

| Area | Problem |
| --- | --- |
| Identity | Stock dark theme with a periwinkle glow, Inter and mono labels. Nothing tied the design to the person. |
| Hierarchy | The first screen led with a name, not with what you do. Cards, chips and pills carried nearly everything. |
| Length | `/projects` stacked ten complete case studies: 29,199px tall on a phone. |
| Project cards | Clicking a preview opened a lightbox, not the case study. |
| Unused content | The integrations data (`NODES`) was not shown anywhere. |
| Dialogs | No focus trap, so the keyboard could reach the page behind them. |
| Diagrams | Emoji labels and purple inline styles unrelated to the rest of the site. |
| Recruiter Q&A | "HRM & WPS payroll" returned the real-estate answer. |
| Code | One 3,782-line stylesheet. Whole pages were client components. |

## Design direction

The palette comes from the portrait. Its cool grey wall is the page colour, so in the light theme the photo
stands directly on the page, and the oxblood knit is the accent and panel colour. Archivo is the only typeface;
its width axis separates wide headlines from normal text and narrow labels. The signature element is a patch
panel that wires real platforms to the case studies behind them.

Research covered 2026 portfolio round-ups and trend reports. Large type and CSS scroll-driven animation were
adopted. Glass effects, gradients, bento grids and smooth-scroll libraries were left out on purpose.

## What changed

**Homepage**

- Hero: positioning headline, portrait, and a hiring snapshot with copyable contact details
- Selected work: full-width projects alternate with uneven pairs; previews link to the case study
- Connected systems (new): pick a platform to see its role, stack and case study
- Services and process (new): each item cites a published project
- Toolkit: readable rows with a "Primary only" filter, replacing chips and category tabs
- Experience: headline numbers sit beside the job that produced them
- Recommendations, About, certificates and FAQ: new layouts, same content
- Contact: the form is now on the page as well as in the dialog

**Projects**

- `/projects` is a browsable index with the same search and category filters
- Case studies have a large gallery with thumbnails, results, a sticky role and stack column, and a next-project preview
- The WiseMarket, ZenaWalk and CrediPost diagrams share one style

**Design system**: tokens for colour, type, spacing, radius, shadow and motion live in `app/globals.css`, with
one set each for light, dark and oxblood panels.

## Responsive

- Phones get their own layout: paired buttons, swipeable filters, a full-screen menu, in-place systems list, and
  no repeated facts.
- `/projects` on a 375px phone went from 29,199px to about 8,100px.
- The phone homepage is about the same length as before (18,111px to about 18,400px) while adding services,
  process, connected systems and the inline contact form.

## Checks run on the production build

| Check | Result |
| --- | --- |
| Horizontal overflow at 320, 375, 768, 1024, 1440 and 1920px | None |
| Text contrast (WCAG AA) at 320px and 1440px light, 1440px dark, every route | Passes |
| Internal links and section anchors | None broken |
| One `h1` per page, `alt` on every image | Passes |
| Menu, filters, search, gallery, lightbox, dialogs, Q&A, form states | Pass |
| Largest Contentful Paint (local machine) | About 0.8s |
| Layout shift | Below 0.001 |
| Transfer on the homepage | 183 KB JS, 9 KB CSS, 88 KB font |

Also: reduced-motion support, native `<dialog>` focus handling, updated Open Graph images, icons and theme colours.
Existing metadata, structured data, sitemap and robots rules were kept.

## Please review

1. **New copy.** The hero headline, `SERVICES` and `PROCESS` were written for this redesign from your existing case
   studies. Confirm they describe how you work, especially "Deduplication rules came first".
2. **Two figures left out.** `NODES` mentions "4,000+ buyer leads" and "10,000+ monthly shipments". Your resume has
   neither, so the site does not show them. The data is untouched.
3. **Diagram details.** The WiseMarket diagram still shows existing claims the resume does not mention, such as
   "10,000+ Monthly OTPs".

## Remaining

- Contact form: success, error and fallback were tested with simulated responses, and server validation with a real
  request. No real email was sent.
- Only Chrome was tested, with emulated phones. Safari, Firefox and real devices were not.
- External links were not opened.
- The real-estate and HRM screenshots are 1024px wide and look slightly soft on large screens. Higher-resolution
  captures would help most.
- `PROJECT_SUMMARY.md` was already out of date and still describes an earlier design.
