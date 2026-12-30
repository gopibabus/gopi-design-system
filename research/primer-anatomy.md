# Primer anatomy and what may be reused

Research for [issue #2](https://github.com/gopibabus/gopi-design-system/issues/2). Checked on 2026-12-30.

Repo facts are pinned to these commits; package values come from the published `@primer/primitives` 11.10.1.

| Repo | Commit read |
| --- | --- |
| primer/primitives | [`4f2d11b`](https://github.com/primer/primitives/tree/4f2d11ba644b004bd463d0f0db61ce404d13d91c) |
| primer/react | [`6f0fa78`](https://github.com/primer/react/tree/6f0fa7894d8b91285cdf14bb4265a0aa752f4d82) |
| primer/css | [`149fefd`](https://github.com/primer/css/tree/149fefd5956eb4955dc3c509f6b3e8c6a5861794) |
| primer/brand | [`d00ead5`](https://github.com/primer/brand/tree/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4) |
| primer/octicons | [`29e4a4b`](https://github.com/primer/octicons/tree/29e4a4b83fd280f6bb05ac903e5ea36aa80001b7) |

Statements are verified against the linked source unless marked **Inference**. The licensing part is a reading of published terms, not legal advice.

## Short answer

- Primer is a token package (Primitives), two component systems (Product UI and Brand UI), an icon set (Octicons), and documentation. Product UI has 62 documented components; Brand UI has 54.
- Tokens have three tiers: base, functional, component/pattern. The package ships 14 color themes, each defining 959 variables.
- Its look comes from cool grays, thin borders, small radii, 14px interface text, compact 32px controls and little shadow, with color kept for status and links. Product and marketing primary buttons are green.
- The five repos are MIT-licensed, so code, token values and most icons may be reused if the copyright notice and license text travel with them.
- MIT does not cover GitHub's logos, mascots or name. The live documentation text and images have no clear reuse license. Mona Sans and Hubot Sans are under the SIL Open Font License, not MIT.
- Safest course: take structure and method, write our own code, words and values, and reuse only Octicons (minus GitHub marks) if we want them.

## 1. Tokens: tiers and naming

[Primer's naming page](https://primer.style/product/primitives/token-names/) describes three categories:

| Tier | Purpose | Primer's examples |
| --- | --- | --- |
| Base | Lowest level, maps to raw values | `base-size-4`, `base-color-green-5` |
| Functional | Global interface patterns | `bgColor-inset`, `borderColor-default` |
| Component/pattern | One component or shared pattern | `button-primary-bgColor-hover`, `control-danger-borderColor-rest` |

Base colors [do not respect color modes and should never be used directly; functional tokens are the most used, and component tokens are limited](https://primer.style/product/getting-started/foundations/color-usage/).

A name is assembled from prefix, namespace, pattern, variant, property and scale. [Only the property is required](https://primer.style/product/primitives/token-names/). Blocks are joined by dashes and multi-word blocks use camelCase: `button-primary-bgColor-hover`. Modifiers come from fixed vocabularies:

- Color: `default`, `muted`, `emphasis`
- Size: `xsmall` to `xxlarge`
- Density: `condensed`, `normal`, `spacious`
- Thickness: `thin`, `thick`, `thicker`
- Viewport: `narrow`, `regular`, `wide`

Source and build:

- Source is JSON5 with `$value`, `$type` and `$description`, in [`src/tokens/{base,functional,component}`](https://github.com/primer/primitives/tree/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens). [Style Dictionary compiles it, and `$extensions` follows the W3C token format](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/README.md).
- A token holds one default value plus only the per-theme differences, under `org.primer.overrides` ([example: `fgColor`](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/functional/color/fgColor.json5)).
- Tokens also carry machine-readable usage rules under `org.primer.llm` ([same file](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/functional/color/fgColor.json5)).
- Brand UI has its own [token package](https://github.com/primer/brand/tree/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/packages/design-tokens/src/tokens), with a `brand` prefix.

## 2. Color roles and themes

### Neutral scale

Fourteen steps, 0 to 13. [The dark scale is inverted, so both modes can share functional tokens](https://primer.style/product/getting-started/foundations/color-usage/).

| Steps | Documented job |
| --- | --- |
| 0 to 5 | Backgrounds |
| 7 and 8 | Borders and dividers; 8 is the minimum for interactive control borders |
| 9 and 10 | Text and icons; 9 is the minimum for text on steps 0 to 4 |

The grays are not neutral: light step 9 is `#59636E` (about 211° hue, 10.6% saturation) in the [light scale](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/base/color/light/light.json5). The dark page background is `#0D1117`, from the [dark scale](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/base/color/dark/dark.json5).

### Roles

[Documented roles](https://primer.style/product/getting-started/foundations/color-usage/):

| Role | Use |
| --- | --- |
| `accent` | Links, selected, active and focus states, **and neutral information** |
| `success` | Primary buttons, positive messages |
| `attention` | Warnings, active processes |
| `danger` | Destructive buttons, errors |
| `open`, `closed`, `done` | Issue and pull request state |
| `sponsors` | GitHub Sponsors |

The [source](https://github.com/primer/primitives/tree/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/functional/color) also defines `severe`, `neutral`, `draft` and `upsell`. Each role has a foreground color, plus `muted` and `emphasis` versions for background and border. Emphasis backgrounds are [always paired with `fgColor-onEmphasis`](https://primer.style/product/getting-started/foundations/color-usage/).

### Themes

The [theme config](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/scripts/themes.config.ts) lists 14: light, dark, dark-dimmed, and colorblind and tritanopia versions of light and dark, each with a high-contrast counterpart. The [docs still say nine](https://primer.style/product/getting-started/foundations/color-usage/).

A theme is chosen with `data-color-mode` (`light`, `dark`, `auto`), `data-light-theme` and `data-dark-theme` ([CSS platform source](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/platforms/css.ts)). `auto` follows `prefers-color-scheme`. The published 11.10.1 CSS contains no `prefers-contrast` rule, so **high contrast needs an explicit choice**; the docs do say GitHub [must respect `prefers-contrast` by default](https://primer.style/product/getting-started/foundations/responsive/). Whether github.com's application code does this was not checked.

Brand UI has [only light and dark](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content/introduction/theming.mdx); high-contrast settings resolve to those defaults.

### Contrast rules and what they yield

[Automated checks](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/scripts/colorContrast.config.ts) list the exact pairs to test:

| | Text | Borders |
| --- | --- | --- |
| Normal themes | 4.5:1 | 3:1 |
| High-contrast themes | 7:1 | 4.5:1 |

Ratios computed for this note from the [published theme files](https://www.npmjs.com/package/@primer/primitives/v/11.10.1), against the default background:

| Token | Light | Dark | Light high contrast | Dark high contrast |
| --- | --- | --- | --- | --- |
| `borderColor-default` | `#D1D9E0`, 1.43 | `#3D444D`, 1.92 | `#454C54`, 8.70 | `#B7BDC8`, 10.88 |
| `borderColor-emphasis` | `#818B98`, 3.45 | `#656C76`, 3.57 | same as default | same as default |
| `fgColor-muted` | `#59636E`, 6.11 | `#9198A1`, 6.50 | `#454C54`, 8.70 | `#B7BDC8`, 10.88 |

Resting controls use `borderColor-default`, so a resting control border is below 3:1 in the normal themes. The checks test `control-borderColor-emphasis` instead. High contrast is mainly **much stronger borders and darker or lighter text**, not a new palette.

## 3. Type, spacing, shape and motion

All values are in the published [`@primer/primitives` 11.10.1](https://www.npmjs.com/package/@primer/primitives/v/11.10.1), built from the [token source](https://github.com/primer/primitives/tree/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens).

| Product type role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Display | 40 | 500 | 1.375 |
| Title large / medium / small | 32 / 20 / 16 | 600 | 1.5 / 1.625 / 1.5 |
| Subtitle | 20 | 400 | 1.625 |
| Body large / **medium** / small | 16 / **14** / 12 | 400 | 1.5 / 1.5 / 1.625 |
| Caption | 12 | 400 | 1.25 |
| Code block / inline | 13 / 0.9285em | 400 | 1.5 / inherited |

- Each role also has a `shorthand` token that sets [size, family, weight and line height in one `font` declaration](https://primer.style/product/getting-started/foundations/typography/).
- The sans stack now starts with **`Mona Sans VF`**, then system fonts; the mono stack is still system fonts ([source](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/functional/typography/font-stack.json5)).
- Brand UI uses a larger scale, 100 to 1000, that grows by breakpoint. Step 1000 goes 40, 56, 64px, with display line height falling to 1.0 ([source](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/packages/design-tokens/src/tokens/functional/typography/typography-responsive.json)).

| Group | Values |
| --- | --- |
| Base size (px) | 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 64, 80, 96, 112, 128 |
| `space` | xxs 2, xs 4, sm 8, md 12, lg 16, xl 24 |
| Control height | 24, 28, **32 (default)**, 40, 48 |
| Radius | 3, **6 (default)**, 12, full |
| Border width | **1 (default)**, 2, 4 |
| Focus outline | 2 wide, offset -2 |
| Breakpoints | 320, 544, 768, 1012, 1280, 1400 |
| Motion duration | micro 100ms, short 200, medium 300, long 500 |
| Motion easing | enter, exit, move, hover, linear |

[Viewport ranges](https://primer.style/product/getting-started/foundations/layout/) sit above breakpoints: narrow below 768 (one column), regular from 768 (up to two), wide from 1400 (up to three).

Primer's token guide says motion must respect `prefers-reduced-motion` and must [never be used purely for decoration](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/DESIGN_TOKENS_GUIDE.md).

## 4. Product UI: components and patterns

62 components, from the [site map](https://primer.style/sitemap.xml) and the [component index](https://primer.style/product/components/). The grouping is ours.

- **Actions:** ActionBar, ActionList, ActionMenu, Button, ButtonGroup, IconButton, Link
- **Forms:** Autocomplete, Checkbox, CheckboxGroup, FormControl, Radio, RadioGroup, SegmentedControl, Select, SelectPanel, TextInput, TextInputWithTokens, Textarea, ToggleSwitch
- **Navigation:** Breadcrumbs, NavList, Pagination, TreeView, UnderlineNav, UnderlinePanels
- **Overlays:** AnchoredOverlay, ConfirmationDialog, Dialog, Overlay, Popover, Tooltip
- **Feedback:** Banner, Blankslate, InlineMessage, ProgressBar, SkeletonAvatar, SkeletonBox, SkeletonText, Spinner
- **Data and labels:** Avatar, AvatarStack, BranchName, Card, CircleBadge, CounterLabel, DataTable, Details, KeybindingHint, Label, LabelGroup, RelativeTime, StateLabel, Timeline, Token
- **Text and layout:** Heading, PageHeader, PageLayout, SplitPageLayout, Stack, Text, Truncate

Another 25 [internal components](https://primer.style/product/internal-components/) are "not available for external use".

[Interface patterns](https://primer.style/product/ui-patterns/) (10): data visualization, degraded experiences, empty states, feature onboarding, forms, loading, navigation, notification messaging, progressive disclosure, saving.

[Scenario patterns](https://primer.style/product/scenario-patterns/) (9): copy, create, customize, delegate, delete, edit, filter, search, view.

Primer CSS is in ["KTLO mode"](https://github.com/primer/css/blob/149fefd5956eb4955dc3c509f6b3e8c6a5861794/README.md) (maintenance only), and new work is directed to Primer React. The closest thing to our CSS-first approach is therefore no longer where Primer invests.

## 5. Brand UI: components and sections

Brand UI is for [GitHub marketing websites](https://github.com/primer/brand). Its [docs source](https://github.com/primer/brand/tree/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content) has 54 components, 9 form components, 3 layout components and 2 typography components. Primer does not separate "sections" from components. The split below is ours, using our glossary's meaning of Section.

- **Page sections:** Bento, BreakoutBanner, ComparisonTable, CTABanner, CTAForm, EyebrowBanner, FAQ, FeatureComparisonTable, Footnotes, Hero, LogoSuite, MediaPlaylist, MinimalFooter, PricingOptions, River, RiverAccordion, RiverBreakoutTabs, Section, SectionIntro, SectionIntroStacked, SubNav, SubdomainNavBar, TestimonialGroup
- **Building blocks for sections:** AnchorNav, Card, GridlineGroup, IDE, Pillar, Prose, Statistic, Testimonial, Tiles, Timeline
- **Small components:** ActionMenu, Avatar, Breadcrumbs, Button, ButtonGroup, CarouselPagination, Icon, IconButton, Image, InlineCode, Label, MinimalVideoPlayer, NavList, OrderedList, Pagination, Spinner, Tabs, Token, Tooltip, UnorderedList, VideoPlayer
- **Forms:** Checkbox, CheckboxGroup, FormControl, Radio, RadioGroup, Select, TextArea, TextInput, ToggleSwitch
- **Layout and type:** Box, Grid, Stack, Heading, Text

A "River" is a [feature introduced by a text and media pair](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content/components/River/index.mdx). GridlineGroup [separates grid items with continuous lines](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content/components/GridlineGroup/index.mdx).

Product UI and Brand UI duplicate basics such as Button, Card, Label and Tooltip. Our single library avoids that.

## 6. A component's documentation page

Primer's [documentation guide](https://primer.style/product/contribute/documentation) sets three tabs for Product UI:

| Tab | Contents |
| --- | --- |
| Overview | One-sentence description, implementation status and links (React, Rails, Figma), live examples per variant, API, related links |
| Guidelines | Anatomy diagram, when to use and not use, do/don't pairs, content, layout and responsive advice |
| Accessibility | Expectations by theme (presentation, adaptability, interaction, assistive technology), keyboard, target size, known issues, how to test |

[Button](https://primer.style/product/components/button/) follows this. Its [accessibility tab](https://primer.style/product/components/button/accessibility) separates what is built in from what the implementer must do.

Other useful conventions:

- [Status labels](https://primer.style/product/getting-started/component-status/): experimental, ready, deprecated.
- A ["minimum viable" page](https://primer.style/product/contribute/documentation): description, links, image, basic usage.
- API facts live in a [`Button.docs.json`](https://github.com/primer/react/blob/6f0fa7894d8b91285cdf14bb4265a0aa752f4d82/packages/react/src/Button/Button.docs.json) beside the code: props, stories, status, accessibility review date.
- Brand UI uses [Guidelines and React tabs](https://github.com/primer/brand/tree/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content/components/Hero), with accessibility often a section inside Guidelines ([Button](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/apps/next-docs/content/components/Button/index.mdx)).

## 7. What makes it recognizable

Verified ingredients:

- **Cool gray everywhere.** Blue-tinted neutrals, near-black `#1F2328` text, `#F6F8FA` panels ([light scale](https://github.com/primer/primitives/blob/4f2d11ba644b004bd463d0f0db61ce404d13d91c/src/tokens/base/color/light/light.json5)).
- **Lines before shadows.** 1px borders by default; the small resting shadow is only 1 to 2px at about 3 to 4% opacity in light mode (published CSS, section 3).
- **Compact shape.** 32px controls, 6px radius, medium-weight 14px labels ([Button CSS](https://github.com/primer/react/blob/6f0fa7894d8b91285cdf14bb4265a0aa752f4d82/packages/react/src/Button/ButtonBase.module.css)).
- **Hierarchy without color.** Primer says to [avoid color as a primary method of emphasis](https://primer.style/product/getting-started/foundations/typography/).
- **Color with meaning.** Green primary action, blue link and focus, purple done, red closed (section 2).
- **Octicons.** 16 and 24px grids, [1.5px stroke, round caps, 1px corners](https://primer.style/octicons/design-guidelines).
- **Marketing layer.** Neutrals anchored by a single hero color, [GitHub Green `#0FBF3E`](https://brand.github.com/foundations/color); a [visible grid shown through selective borders](https://brand.github.com/graphic-elements/layouts); [monospace and "code-inspired elements"](https://brand.github.com/brand-identity/attributes).
- **The contribution square.** GitHub calls it the [foundation of its illustration system](https://brand.github.com/graphic-elements/illustration), repeated and scaled into patterns, with dithering.

**Inference:** the parts that say "GitHub" on sight are the green primary button, the blue-gray palette, the contribution squares, Mona Sans, Octicons' git icons and the mascots. The parts that merely say "careful developer tool" are the density, thin borders, small radii, gray hierarchy, visible grid and mono labels. The settled direction (black and white buttons, underlined black links, other fonts) already drops several of the first group.

## 8. Licenses and reuse

### What each thing is published under

| Item | License | Source |
| --- | --- | --- |
| Primitives, React, CSS, Brand, Octicons repos | MIT | [primitives](https://github.com/primer/primitives/blob/main/LICENSE), [react](https://github.com/primer/react/blob/main/LICENSE), [css](https://github.com/primer/css/blob/main/LICENSE), [brand](https://github.com/primer/brand/blob/main/LICENSE), [octicons](https://github.com/primer/octicons/blob/main/LICENSE) |
| GitHub logos in Octicons | MIT file, **plus** "be sure to follow the GitHub logo guidelines"; MIT is stated as applying "to all other files" | [Octicons README](https://github.com/primer/octicons/blob/29e4a4b83fd280f6bb05ac903e5ea36aa80001b7/README.md#license) |
| `@primer/brand-css` | Its `package.json` says `UNLICENSED`, although the repo root is MIT | [package.json](https://github.com/primer/brand/blob/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/packages/css/package.json) |
| Mona Sans, Hubot Sans | SIL OFL 1.1, reserved font names | [Mona Sans](https://github.com/github/mona-sans), [Hubot Sans](https://github.com/github/hubot-sans) |
| GitHub logos, Octocat, brand.github.com contents | All rights reserved; written permission needed beyond the listed uses | [Logo page, Legal](https://brand.github.com/foundations/logo) |

The brand repo carries Mona Sans and Hubot Sans files in a [package marked MIT with no OFL file beside them](https://github.com/primer/brand/tree/d00ead5b08f6c54c9f47df8a4b1059f8bbfa9ff4/packages/fonts). The font repos are the authority. We are not using these fonts, so this only matters if we copy that folder.

### Exceptions MIT does not cover

- **Trademarks.** GITHUB, its logo, INVERTOCAT, OCTOCAT and the Octocat logo are [registered trademarks](https://brand.github.com/foundations/logo). The same page allows a logo to link to GitHub or to a GitHub profile, unmodified and less prominent than your own. It forbids using one as your own logo or suggesting endorsement. The [Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#2-github-trademarks-and-logos) point to the same guidelines.
- **Mascots.** The Octocat design is ["the exclusive property of GitHub"](https://brand.github.com/foundations/logo). Public use of mascots [needs GitHub brand team approval](https://brand.github.com/graphic-elements/mascots).
- **github.com itself.** The Terms say its look and feel is copyrighted and forbid reusing ["any portion of the HTML/CSS, JavaScript, or visual design elements or concepts"](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#1-githubs-rights-to-content) without permission. "Website" there means github.com and its subdomains; primer.style is not named.

**Inference:** the MIT grant covers what is in the repos, not what is copied off github.com. US copyright [does not extend to any idea, system or method of operation](https://www.law.cornell.edu/uscode/text/17/102), so borrowing tiers, roles or a page structure is low risk. A pixel-level imitation of github.com is the thing to avoid.

### Octicons in detail

407 icon names in 784 SVG files: 9 at 12px, 406 at 16, 367 at 24, plus 48px and 96px Copilot files ([folder](https://github.com/primer/octicons/tree/29e4a4b83fd280f6bb05ac903e5ea36aa80001b7/icons)). They are GitHub-only in scope: the project [accepts icons only from staff and only for GitHub's interface](https://github.com/primer/octicons/blob/29e4a4b83fd280f6bb05ac903e5ea36aa80001b7/CONTRIBUTING.md). No Mona artwork was found by file name in the icon folder.

- Leave out of a general icon set: `mark-github`, `logo-github`, `logo-gist`. The mark is fine for one job, linking to a GitHub profile.
- Also leave out, as product or character marks (**inference**; the README names only "the GitHub logos"): `copilot*`, `dependabot`, `hubot`, `squirrel`, `codespaces`, `vscode`, `mcp`.

### What an independent system may reuse

| Reuse | Condition |
| --- | --- |
| Structure: tiers, role names, naming slots, contrast matrix, doc tabs | None found; write our own wording |
| Token values, CSS, JavaScript, components | Keep GitHub's copyright and the MIT text in the package |
| Octicons, minus the marks above | Same notice; do not alter the GitHub marks |
| Mona Sans / Hubot Sans | OFL terms; not needed here |
| GitHub logo | Only to link to or refer to GitHub, unmodified |
| Live docs text and images, brand.github.com contents, mascots, GitHub Green as our identity | Do not reuse |
| The words "Primer" and "GitHub" | Factual credit only ("inspired by"), with no implied endorsement |

The last two rows combine the sources above with our judgment.

## 9. What this implies for later tickets

Options, not decisions.

### #6 Visual direction

- **Gray temperature:** (a) true neutral, farthest from GitHub; (b) a very slight cool or warm tint; (c) Primer-like blue-gray, nearest to GitHub. With so little other color, this choice will carry much of the identity.
- **Blue as Accent and information color:** Primer does exactly this, with `accent` covering focus, selection and "neutral information", so it is workable. The cost is a stronger resemblance if blue also comes with blue-gray neutrals, and less distinction between "selected" and "information". A violet or teal Accent would need a separate information color.
- **Shape and density:** (a) Primer's 6px radius and 32px controls; (b) sharper corners, 0 to 4px, to suit micrographics; (c) roomier controls for a portfolio.
- **Micrographics:** dot matrices, rings and bar strips stay clear of GitHub's motif. A grid of rounded squares in graded tints reads as the contribution graph, so keep dots round, or use a square grid only for real activity data.
- **Grid lines:** visible gridlines suit a monochrome system and are a common idea; the Primer version is GridlineGroup.

### #9 Tokens and the four themes

- **Tiers:** (a) Primer's three; (b) base and semantic only, adding component tokens when a port needs one. Primer itself limits component tokens.
- **Names:** (a) Primer's slot order and camelCase blocks under `--gopi-`; (b) all-kebab-case names, easier to read in plain CSS.
- **Grays:** a 14-step scale, inverted for dark, with a stated job per step, is worth testing as is. Values should be ours.
- **Theme differences:** store one default and only the overrides, as Primer does. High contrast can then mostly change borders and secondary text.
- **Selecting high contrast:** (a) attribute only, like Primer's package; (b) also follow `prefers-contrast: more` when set to auto, which would improve on it.
- **Checks:** 4.5:1 text and 3:1 borders, rising to 7:1 and 4.5:1, are ready-made targets. Decide openly whether a **resting** control border must meet 3:1. Primer's does not.
- **Fewer tokens:** 959 variables per theme reflects GitHub's scale (285 of them are `display` colors). A v1 could be far smaller.

### #11 v1 component and section list

- Use sections 4 and 5 as a checklist against what gopibabu.dev uses, not as a target.
- **Likely irrelevant to a portfolio:** BranchName, StateLabel, SelectPanel, TreeView, SplitPageLayout, PricingOptions, IDE, SubdomainNavBar, RiverBreakoutTabs.
- **Likely candidates to check:** Button, Link, Card, Label, Tabs or underline navigation, Timeline, Breadcrumbs, form fields; Hero, SectionIntro, River, Statistic, CTA banner, footer, Prose.
- **Names:** Primer's "River", "Pillar" and "Bento" are house terms. Plain names such as "feature row" may serve better.
- **Docs per component:** (a) three tabs; (b) one page with the same three headings, lighter for a small library. Either way, a one-file description per component fits the plan to generate the framework ports.
- **Icons (unsettled on the map):** (a) Octicons minus the marks, with the MIT notice; (b) a neutral set, avoiding a visible GitHub signature.

## 10. Not verified

- Any license for the live primer.style text and images. None was found on the pages read, and the source of the Product UI docs site was not located in the five repos.
- Whether GitHub intends `UNLICENSED` on `@primer/brand-css`, or whether it is an oversight. Avoid that package.
- The trademark status of the Copilot, Dependabot, Hubot, VS Code and MCP icons.
- Whether the MIT license on Octicons legally extends to the GitHub logo files. The README wording is ambiguous, but trademark rules apply regardless.
