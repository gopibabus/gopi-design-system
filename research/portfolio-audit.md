# Portfolio audit: what the public pages of gopibabu.dev use

Research for [issue #3](https://github.com/gopibabus/gopi-design-system/issues/3), checked on 2026-12-30.

## Short answer

The public site is small and consistent. Most of it is static: headers, cards, tags, labels, links and article text. Few things need JavaScript: the navigation menu, the phone menu, the theme switch, the sidebar, image zoom, live search, forms, copy buttons and the stack pickers.

To replace the site's public components, v1 needs roughly 28 Components and 15 Sections, listed in the [candidate table](#candidates-for-v1-input-for-issue-11). Tabs, accordions, custom selects, date ranges, context menus and progress bars appear publicly only on [/design-system](https://gopibabu.dev/design-system), which is going to redirect.

Four facts bear on decisions already made:

1. **Every page is set entirely in JetBrains Mono.** Moving to a sans typeface plus OpenMono changes line lengths and widths everywhere.
2. **No public page outside the gallery uses an accent color.** The current sidebar item has a gray fill, and the current nav item only has darker text.
3. **Page content needs JavaScript today.** Without it, a page shows a simple header, a title, a short intro and a footer. Components that are styled before JavaScript loads won't fix that on their own.
4. **Dark is a manual choice.** The site ignores the operating system's dark setting, and it has no high-contrast theme.

## How this was measured

- A signed-out headless Chromium visited all 46 addresses in the public sitemap at 1280px and 320px, plus a missing page and a tag-filtered blog list.
- Counts are visible instances at 1280px in the light theme. They cover **45 pages**: the 46 addresses minus the /design-system gallery, whose samples would distort the numbers. "On 16 pages" means 16 of those 45.
- Counts are approximate. They change with content and screen width, and repeated pages (11 posts, 7 stacks) weigh more than one-off pages.
- Menus, drawers, the theme switch, zoom, pickers, search and print were tried live. No form was submitted.
- Items marked † were confirmed from the site's own code because triggering them would have sent data. Pages that ask for sign-in were not audited.

| Page type | Pages | Example |
| --- | ---: | --- |
| Blog posts | 11 | [Choosing an LLM](https://gopibabu.dev/blog/ai/choose-ai-model-2025) |
| Stacks: index, areas, details | 11 | [/stacks](https://gopibabu.dev/stacks) |
| Blog index and categories | 7 | [/blog](https://gopibabu.dev/blog) |
| Certifications: index, details | 3 | [/certifications](https://gopibabu.dev/certifications) |
| Stack pickers: hub, two pickers | 3 | [/stack-picker](https://gopibabu.dev/stack-picker) |
| Booking pages | 3 | [/calendar](https://gopibabu.dev/calendar) |
| One-off pages | 7 | [Home](https://gopibabu.dev), [Portfolio](https://gopibabu.dev/portfolio), [Contact](https://gopibabu.dev/contact), [Libraries](https://gopibabu.dev/libraries), [Lists](https://gopibabu.dev/lists), [Utility Apps](https://gopibabu.dev/utils), [Transcripts](https://gopibabu.dev/transcripts) |

## Components in use

"JS" says whether the behavior needs JavaScript in a vanilla build, not how the site does it today.

| Component | Use | Variants and states seen | JS |
| --- | --- | --- | --- |
| Button, primary (black) | Header on every page; 6 more in page content | 32, 40 and 44px; button and link; disabled; busy † | No |
| Button, outline | 31 on about 25 pages | Mostly 32px; one 44px; disabled | No |
| Button, ghost icon | 14 on about 13 pages | 32px; disabled | No |
| Button, link style | 2, on Home | With arrow icon | No |
| Tag | 123 on about 20 pages | 99 linked with a tag icon, 24 plain; removable when filtering the blog | No |
| Status pill | 1, on Portfolio | Green "Recent" | No |
| Label (small, uppercase, `//` prefix) | 128 on 42 pages | Plain, or with a status dot | No |
| Card or bordered panel | 106 on 33 pages | Static; 24 fully clickable on 8 pages; one disabled "coming soon" | No |
| Breadcrumb | 14 on 14 pages | Link and current page | No |
| Table of contents | 11, one per post | Two levels; sticky on wide screens | No |
| Search field | 5 on 3 pages | Empty, filled, no match | Live filtering only |
| Text, email and URL input | 5 on 2 pages | Hint, required, error † | Inline errors only |
| Textarea | 1, on Contact | Same as inputs | Inline errors only |
| Toggle option | 146 on 2 pages | Selected, not selected, with logo | Yes |
| Sidebar navigation | 12 on 12 pages | Item with icon and count; current; icon rail; phone drawer | Collapse, resize, drawer |
| Description list | 2 | Certification facts | No |
| Table | 2, in one post | Plain article table | No |
| Figure with caption | 2 | Article image | No |
| Empty state | 4 kinds | No items, no match, first-use prompt | No |
| Inline message | Conditional † | Error, notice, success | Yes, to announce changes |
| Icon | About 45 outline icons | Most used: tag, external link, folder, calendar, chevron | No |
| Logo tile | On 14 pages | Brand logo; initials when there is no logo | No |
| Image | 143 on 31 pages | Covers, logos, certificates | No |

No live page outside the gallery has a checkbox, radio, select, tabs, accordion, blockquote or code block. Inline code appears once.

## Sections in use

| Section | Where | Contents |
| --- | --- | --- |
| Site header | Every page | Logo, 4 nav items, theme switch, "Book a call"; becomes a menu button on phones |
| Site footer | Nearly every page | 4 social links, credit |
| Page header | About 40 pages | Breadcrumb or label, title, intro, optional actions |
| Section heading | Home, Portfolio and others | Title with an optional link on the right |
| Hero | Home | Availability dot, two-tone title, intro, 3 actions |
| Logo grid | Home | 6 clients with logo and role |
| Feature grid | Home | 2 by 2, divided by hairlines |
| Tag section | Home, Portfolio | Heading, tags, optional link |
| Call to action | Home | Panel with heading, text and button |
| Timeline | Portfolio | Dated job and education rows |
| Card grid | Libraries, Utility Apps, Stacks, Certifications | 2 or 3 columns, one on phones |
| Post list | Blog and categories | Posts by year, with date and tags |
| Article | 11 posts | Cover, body, table of contents, tags, author card |
| Sidebar workspace | 12 pages: Lists and Stacks | Sidebar beside the content |
| Numbered item list | 7 stacks | Logo, name, description, link |
| Contact | Contact | Info cards beside a form |
| Certificate detail | 2 pages | Zoomable image with facts |
| Picker | 2 pages | Option groups with an export toolbar |
| Not found | Missing pages | Message and two actions |

## Color roles

Text, measured as visible text elements:

| Role | Use |
| --- | --- |
| Muted gray | 814 on 42 pages, the most common |
| Default near-black | 291 on 42 pages |
| Subtle gray | 241 on 30 pages |
| Article grays | About 600, in article text |
| Green | 1, the "Recent" pill |

| Surface or line | Use |
| --- | --- |
| Inset surface | 395 on 33 pages |
| Page surface (white) | 196 on 28 pages |
| Muted surface | 146 on 23 pages |
| Emphasis surface (black) | 18 on 16 pages |
| Default hairline | 336 on 39 pages |
| Muted divider | 127 on 11 pages |
| Dashed link underline | 14 on 5 pages |
| Dashed emphasis border | 3 on 3 pages |

- **Status Colors:** green always shows, on the "Available for work" dot and the "Recent" pill, both with text. Red (errors), amber (notices) and a green success message appear only after an action †.
- **Accent:** none.
- **Other color:** only brand logos and images. Client logos sit on white tiles so they also work in dark.
- **Shape:** corners of 2, 4 and 6px, and full rounding for pills and dots. Only floating layers, such as menus and dialogs, have shadows.

## Type roles

All text is JetBrains Mono.

| Role | Size and weight | Notes |
| --- | --- | --- |
| Page title | 36px, 600 | 30px on phones; on 42 pages |
| Section title | 30px, 600 | |
| Post card title | 24px, 600 | |
| Author name | 20px, 600 | |
| Intro and article text | 15px, 400 | Line height 1.7 |
| Card title | 14px, 600 | |
| Body | 14px, 400 | |
| Small body | 13px, 400 | |
| Caption and metadata | 12px, 400 | |
| Button | 12px, 600 | Uppercase |
| Label | 11px, 500 | Uppercase, 0.18em letter spacing |

## States

| State | How it looks today |
| --- | --- |
| Hover | Slight fill or border change; dashed underlines turn solid |
| Focus | A 2px gray or black ring on buttons and inputs; nav links and the skip link use the browser's own outline |
| Current | Gray fill in the sidebar; darker text only in the header and breadcrumb |
| Selected | Pressed state on picker options |
| Disabled | Dimmed buttons; one dimmed "coming soon" card |
| Busy † | Spinner, or "Sending..." on the button |
| Error † | Red text under the field, with focus moved to the first invalid field |
| Empty | Dashed panel with a short message |

Links vary. Links in running text have a dashed underline. Links in nav, breadcrumbs, card titles, the table of contents and the footer have none.

## Behaviors that need JavaScript

| Behavior | Where | What it does |
| --- | --- | --- |
| Navigation menu | Header, "Applications" | Opens on click; Escape closes it |
| Phone menu | Header | Modal drawer from the right with a nested group |
| Theme switch | Header | Light or dark; remembered; applied before the first paint |
| Sidebar | 12 pages | Collapses to icons (remembered), resizes by mouse or keyboard, becomes a drawer on phones |
| Image zoom | Certificates | Dialog with zoom in, zoom out, reset, wheel, drag and double-click |
| Live search | Blog | Filters as you type; certification search submits instead |
| Form feedback † | Contact | Inline errors, busy state, success message |
| Background task † | Transcripts | Busy state, error and notice messages, downloads |
| Copy | Pickers, Transcripts † | Copies text and confirms it |
| Stack picker | 2 pages | Toggles options, announces the result, enables exports |
| Toast | 12 pages have the region | None appeared while signed out |

Everything else can be plain HTML and CSS.

## Unusual things

- **Print:** printing hides navigation and actions and always uses the light theme. Stack pages have a "Download PDF" button and a layout that scales to one A4 page in two columns with a printed credit.
- **Installed-app mode:** the styles handle it by hiding the header and footer and respecting the phone's safe areas. The public home page has no web app manifest, though, so browsers are unlikely to offer an install.
- **Diagram export:** both pickers draw a node-and-arrow diagram and export it. That is beyond Micrographics, so the site must keep its own drawing code.
- **Booking pages:** a third-party embed fills these three pages. The Design System can't style inside it.
- **Wide screens:** page containers grow above 1440px; text size stays the same.
- **Accessibility already in place:** a skip link, reduced-motion support, 24px minimum targets, and 16px input text on phones.

Problems worth fixing in the new Components:

- One [post with wide tables](https://gopibabu.dev/blog/ai/choose-ai-model-2025) makes the whole page scroll sideways on phones (674px of content on a 320 or 375px screen). Tables need their own scroll container.
- /design-system also overflows on phones (440px), and the booking page overflows at 320px (344px).
- Some posts have two top-level headings.

## Candidates for v1: input for issue #11

This is a suggestion from usage, not a decision.

| Candidate | Must have | Nice to have | Not needed by public pages |
| --- | --- | --- | --- |
| **Foundations** | Color, type, space, shape and focus Tokens; Themes; basic print rules; skip link; icons | Installed-app rules; one-page print layout | |
| **Actions** | Button: primary, outline, ghost, link; 3 sizes; icon-only; disabled; busy. Copy button | | Danger, success and secondary buttons |
| **Labels and status** | Tag (plain, linked, removable), status pill, Label, inline message, spinner, empty state | Toast | Progress bar |
| **Navigation** | Link, breadcrumb, header menu, drawer, theme switch, sidebar with collapse, table of contents | Sidebar resize | Tabs, context menu |
| **Content** | Card (static, clickable, disabled), article text, table with scroll container, inline code, figure, description list, logo tile | Code block; initials fallback; compact table | Accordion |
| **Forms** | Field with label, hint and error; text, email, URL and search input; textarea; toggle option | Live result count | Checkbox, radio, custom select, date range, Markdown editor |
| **Overlays** | Dialog base, as image zoom needs it | Zoom by wheel and drag | Confirm dialog |
| **Sections** | Header, footer, page header, section heading, hero, logo grid, feature grid, tag section, call to action, timeline, card grid, post list, article with author card, contact, not found | Sidebar workspace layout, numbered item list, certificate detail | Picker, diagrams, booking embed |

Three points for that decision:

- "Not needed" means no public page uses it. Pages that ask for sign-in were outside this audit, so the site may still need its own version of some of these.
- The basics that a future site would expect, such as checkbox, radio and select, have no public use here. Adding them would be a choice to go beyond the first consumer.
- The site has no Micrographics today, so usage can't say which ones v1 needs.

## Not verified

- Form results, transcript results and coding-agent search results, which were read from code only (†).
- Installed-app mode on a real device, and output on paper.
- Screen readers, and browsers other than Chromium.
