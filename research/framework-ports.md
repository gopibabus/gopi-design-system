# Generating framework ports from one component description

Research for [issue #4](https://github.com/gopibabus/gopi-design-system/issues/4), input for [ticket #10](https://github.com/gopibabus/gopi-design-system/issues/10). Checked on 2026-12-30. Claims come from primary sources (linked) or from throwaway tests run for this ticket (marked **[tested]**, described under [What was run](#what-was-run)).

## Short answer

- **The plan works.** One description can produce ports for React, Vue, Angular and Svelte, and custom elements that enhance page HTML can live inside framework-rendered HTML, including server-rendered HTML.
- **It works under conditions.** If an element adds, moves or replaces nodes before the framework hydrates, hydration fails in React, Vue and Svelte and usually in Angular. If it moves or replaces nodes the framework rendered, later updates can crash, in React even without server rendering.
- **The fix is small and generated.** Each port renders a `defer-hydration` attribute on the custom element and removes it once the framework is done. The element waits until then. This was clean in all four frameworks **[tested]**.
- **A Custom Elements Manifest is not enough as the one description.** It covers only custom elements. A CSS-only component such as a `<button>` with a class has no place in it, and it does not say what HTML goes inside an element or which property and event form the two-way binding. A small extra description is needed.
- **No existing generator covers the need.** Good types-only generators exist for React, Vue and Svelte. The wrapper generators for React and Angular have no form binding, and the Angular one lost values in our server-rendering test.
- **Recommendation for #10:** ship thin generated wrappers from a small generator of our own, plus types for the raw tags from existing generators.

## Riskiest point: elements and frameworks sharing child HTML

### What was tested

A custom element wrapped three framework-rendered buttons. It enhanced them in different ways, and its script ran either before hydration, after hydration, or with no server HTML at all. The framework then changed text, added, removed and reordered buttons, inserted a node at the front, changed classes, and unmounted.

### Element script runs before hydration

| What the element does to its children | React 19.3 | Vue 3.5 | Svelte 5.64 | Angular 22.3 |
| --- | --- | --- | --- | --- |
| Sets attributes the framework does not set (`role`, `aria-*`, `data-*`) | Works; attributes stay. Development-only warning | Works, no warning | Works, no warning | Works, no warning |
| Adds its own class where the framework also sets the class | Stays until the next class change, then lost | Development warning; host class lost at once | Lost at hydration | Works; Angular changes classes one by one |
| Appends a node | **Hydration fails; whole root rendered again** | Mismatch; the added node is **deleted** | Mismatch; rendered again | Works in our template |
| Inserts a node first | **Fails; root rendered again** | Mismatch; node deleted | Mismatch; rendered again | **Fails with NG0500; page stays broken** |
| Wraps or moves children | **Fails, then crashes on the next list change** | Mismatch; wrapper removed | Mismatch; rendered again | **Fails (NG0500, or NG0501 in production)** |
| Rewrites text | **Fails; root rendered again** | Mismatch; text reset | Text reset | Text reset |
| Replaces the children | **Fails, then crashes on the next list change** | Mismatch; framework version wins | Mismatch, then updates no longer show | **Fails** |

All rows **[tested]** in development and production builds. The result was the same in both except for warning text and what Angular left on screen after failing.

"Rendered again" also means the element is disconnected and a new one connects, so it runs twice.

This matches the documentation. Angular says that "injecting additional nodes using `appendChild`" and moving nodes cause hydration errors, and that third-party scripts should wait until after hydration ([guide](https://angular.dev/guide/hydration#direct-dom-manipulation)). Vue says it discards mismatched nodes and mounts new ones ([guide](https://vuejs.org/guide/scaling-up/ssr#hydration-mismatch)). Svelte warns whenever the structure differs ([reference](https://svelte.dev/docs/svelte/runtime-warnings)).

### Element script runs after hydration, or no server HTML

- Attributes, and nodes appended or inserted, survived in all four frameworks **[tested]**. In browser-only Angular our element saw no children and so added nothing (see [below](#what-works-wait-per-element)). One flaw: in React, reordered items can land *after* an appended node (`c EXTRA x a`), so never rely on where an added node sits.
- **Moving, wrapping or replacing** children still crashes React on the next list change (`removeChild ... not a child of this node`). Vue throws after a replace. Svelte and Angular fail silently after a replace: updates never show **[tested]**.
- **Rewriting text** disconnects Svelte and Angular from it: later text updates never show **[tested]**.

So this is not only a server-rendering problem. The rule "never move, replace or rewrite authored children" applies everywhere.

### Loading the script late is not enough

Several tools avoid the problem by importing the element inside an effect, for example `ssrSafe` in [@wc-toolkit/react-wrappers](https://github.com/wc-toolkit/react-wrappers). A definition upgrades *every* matching element on the page at once, including ones in parts React has not hydrated yet. With one element outside a `<Suspense>` boundary and one inside a boundary that was still waiting, the inner element was upgraded early and React reported "Hydration failed", showing the fallback again **[tested]**. CDN use has the same problem, since the script runs whenever it arrives.

### What works: wait per element

The [defer-hydration proposal](https://github.com/webcomponents-cg/community-protocols/blob/main/proposals/defer-hydration.md) from the Web Components Community Group defines an attribute that tells an element not to start, and whose removal tells it to go. It is a 2021 proposal, not a standard, but needs no library:

```js
static observedAttributes = ['defer-hydration'];
connectedCallback() { if (!this.hasAttribute('defer-hydration')) this.enhance(); }
attributeChangedCallback(name, oldValue, newValue) {
  if (oldValue !== null && newValue === null && this.isConnected) this.enhance();
}
```

The port renders the attribute and removes it in `useEffect` (React), `onMounted` (Vue), an attachment (Svelte) or `afterNextRender` (Angular). An element that appends a node then hydrated without a warning in all four, kept working after updates, and passed the Suspense case above **[tested]**. In plain HTML the attribute is absent, so the element starts at once.

It also fixes an Angular problem unrelated to servers. When Angular renders in the browser, `connectedCallback` runs with **no children and no bound attributes**; the other three had all children in place **[tested]**. Our test element did nothing at all there, and worked once deferred.

### Safe ways to add nodes

1. **Best: do not add any.** The port and the documented HTML already contain every part, so the page looks right before JavaScript loads.
2. **Add after the port gives the signal**, as above.
3. **An empty part owned by the element.** An empty `<div data-part>` filled by the element before hydration was accepted by Vue, Svelte and Angular. React fails unless that `<div>` has both `suppressHydrationWarning` and `dangerouslySetInnerHTML={{__html: ''}}`; with `suppressHydrationWarning` alone it still fails **[tested]**. React documents that prop for differing attributes and text only ([reference](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors)).

### State both sides can change

If an element sets its own `open` attribute while the framework still passes `open={false}`, nothing puts it back: the framework sees no change on its side **[tested in React]**. Every state the user can change needs an event, and the port must feed it back.

`ElementInternals` states caused no hydration warning at all, because they are not in the HTML **[tested in React]**. They suit state that only the element and its CSS need.

## Rules this suggests for components

1. Never move, wrap, replace or remove authored children, and never rewrite their text.
2. On authored children, set only attributes the documented HTML does not set. Never touch `class` or `style`; use `data-*` or `aria-*`.
3. Support `defer-hydration`.
4. Expect children and attributes to arrive or change later: use `attributeChangedCallback` and a `MutationObserver`. The HTML standard also warns that `connectedCallback` can run more than once ([standard](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-element-conformance)).
5. Declare every public property on the class, backed by an attribute for simple values. Properties without simple values are optional extras, never needed for the first view.
6. On start, take over properties set before the element was defined. Vue's `v-model` and the generated Angular wrapper both set `value` early, and that plain property then hid the element's own accessor **[tested]**.
7. Events: lowercase or dashed names, `bubbles: true`. Form controls use `value` or `checked` with standard `input` and `change` events.

Prefer real form controls inside the HTML (`<gopi-field><input></gopi-field>`). Native two-way binding then works untouched in every framework **[tested]**, forms submit without JavaScript, and nothing below about forms is needed for them.

## Custom elements in each framework today

| | React 19 | Vue 3.5 | Angular 22 | Svelte 5 |
| --- | --- | --- | --- | --- |
| Setup for raw tags | None | `compilerOptions.isCustomElement` ([docs](https://vuejs.org/guide/extras/web-components#using-custom-elements-in-vue)) | `CUSTOM_ELEMENTS_SCHEMA` per component ([docs](https://angular.dev/guide/components/advanced-configuration#custom-element-schemas)) | None |
| Property or attribute | Property if the element has it, else attribute ([docs](https://react.dev/blog/2024/12/05/react-19#support-for-custom-elements)) | Property if the element has it ([docs](https://vuejs.org/guide/extras/web-components#passing-dom-properties)) | Explicit: `[x]` property, `[attr.x]` attribute ([docs](https://angular.dev/guide/templates/binding)) | Property if a setter exists; before definition, only objects ([source](https://github.com/sveltejs/svelte/blob/main/packages/svelte/src/internal/client/dom/elements/attributes.js)) |
| Event `gopi-change` | `ongopi-change` | `@gopi-change` | `(gopi-change)` | `ongopi-change` |
| Types for raw tags | Extend `React.JSX.IntrinsicElements` | Extend `GlobalComponents` ([docs](https://vuejs.org/guide/extras/web-components#non-vue-web-components-and-typescript)) | None | Extend `SvelteHTMLElements` ([docs](https://svelte.dev/docs/svelte/typescript#Enhancing-built-in-DOM-types)) |

**Angular checks nothing on raw tags.** With `CUSTOM_ELEMENTS_SCHEMA`, a misspelled property, a wrong value and an unknown event all compiled. With a component whose selector is the tag, the misspelling and the wrong value were errors, and other unknown tags were errors too **[tested]**.

[Custom Elements Everywhere](https://custom-elements-everywhere.com/) still tests Angular 20.1.6 and Svelte 4.2.19 ([angular](https://github.com/webcomponents/custom-elements-everywhere/blob/main/libraries/angular/package.json), [svelte](https://github.com/webcomponents/custom-elements-everywhere/blob/main/libraries/svelte/package.json)), so its results do not cover the current versions of those two. It does not test hydration.

### Server output differs, and booleans are a trap

Same props on an unknown custom element, rendered on the server **[tested]**:

| Prop | React | Vue | Svelte | Angular `[prop]` |
| --- | --- | --- | --- | --- |
| `"txt"`, `0` | `s="txt" n="0"` | same | same | **nothing** |
| `true` | `t=""` | `t="true"` | `t="true"` | nothing |
| `false` | omitted | **`f="false"`** | **`f="false"`** | nothing |
| object, function | omitted | omitted | **`o="[object Object]"`, function source** | nothing |

- `f="false"` still matches the CSS selector `[f]`, and `hasAttribute` is true. In Svelte this also happened in the browser when the element was defined later: `checked={false}` ended up **checked** **[tested]**. Ports for Vue and Svelte must turn `false` into `undefined`, and send objects as properties only.
- An Angular port must bind `[attr.x]`, or server HTML has no variants, sizes or values at all.

This alone rules out bare tags as the only answer for Vue, Svelte and Angular.

## Two-way binding and forms

For custom elements that hold the value themselves (a rating or a segmented control), all **[tested]** unless linked:

| | Raw custom element | What the port adds |
| --- | --- | --- |
| React | `value` plus `oninput`. Works | Optional `onValueChange` |
| Vue | `v-model` works for `value`/`input`, and for `checked`/`change` with `type="checkbox"`. We found no documentation for it | `modelValue` and `update:modelValue`, which is [documented](https://vuejs.org/guide/components/v-model) |
| Svelte | `bind:value` is a **compile error** (`bind_invalid_target`). `value={x} oninput=...` works | A component with a [`$bindable`](https://svelte.dev/docs/svelte/$bindable) prop |
| Angular `ngModel`, reactive forms | `ngDefaultControl` works for text-like `value` only; `checked` needs its own directive | See below |
| Angular signal forms | Fails: `NG01914 ... invalid [formField] directive host` | A `value` or `checked` [`model`](https://angular.dev/guide/forms/signals/custom-controls) |

**One Angular implementation now serves all form styles.** Angular 22 says a signal forms control "can be used with Reactive (and Template-Driven) Forms as-is" and must not also implement `ControlValueAccessor` ([guide](https://angular.dev/guide/forms/signals/migration#custom-controls)). A single `FormValueControl` component worked with `[formField]`, `[ngModel]` and `[formControl]` **[tested]**. The port can skip `ControlValueAccessor` if it requires Angular 22, where this interface is marked public API.

An attribute directive on the raw tag also worked with `[formField]` and `[ngModel]`, but it cannot bind `[value]` in its host because directives cannot declare schemas (`NG8002`); it has to set the property itself **[tested]**.

## The description: Custom Elements Manifest

The [manifest](https://github.com/webcomponents/custom-elements-manifest) is a JSON format, schema 2.1.0 (May 2024). Its repository is still active but slow. For each element it lists attributes, members, events, slots and CSS details ([schema](https://github.com/webcomponents/custom-elements-manifest/blob/main/schema.d.ts)). It is still the right base: it can be generated from plain JavaScript with JSDoc, and editors, Storybook and every generator below read it.

**What it cannot say:**

| Missing | Why a port needs it |
| --- | --- |
| Components that are not custom elements | A button that is only `<button class="gopi-button">` needs a port too |
| The HTML inside: parts, tags, order, required items | Our components enhance page HTML, so this is their real interface |
| Which property and event form the two-way binding | `v-model`, `$bindable`, Angular `model` |
| Which class or `data-*` attribute a prop maps to | CSS-only variants |

`static formAssociated` does show up as an ordinary static member, so form controls can be detected, but not their binding **[tested]**.

### Analyzers

| | [`@custom-elements-manifest/analyzer`](https://custom-elements-manifest.open-wc.org/analyzer/getting-started/) | [`@wc-toolkit/cem-generator`](https://cem-generator.wc-toolkit.com/) |
| --- | --- | --- |
| Version | 0.11.0 (2025-11-04) | 1.2.1 (2026-12-29), first published 2026-09-13 |
| Health | 326 stars, 116 open issues and pull requests, two commits in 2026 | Very active, 7 stars, almost all by one person |
| How it reads code | File by file, types as text | TypeScript's type checker |
| Our plain JavaScript test | Correct; writes `schemaVersion` 1.0.0 | Correct; writes 2.1.0 and reads documented selectors in CSS files |

Both gave the same facts for our test element **[tested]**, so switching later is cheap. One trap: an attribute documented only with `@attr`, with no class property, weakened the generated React, Vue and Angular types. Rule 5 above avoids it.

## Generators today

| Generator | Output | Version, last release | Verdict for us |
| --- | --- | --- | --- |
| [`@wc-toolkit/jsx-types`](https://github.com/wc-toolkit/jsx-types) | React types | 1.9.1, 2026-12-23 | Works: wrong value and wrong name caught |
| [`@wc-toolkit/vuejs-types`](https://github.com/wc-toolkit/vuejs-types) | Vue types | 1.0.6, 2026-12-23 | Works, including event types |
| [`@wc-toolkit/svelte-types`](https://github.com/wc-toolkit/svelte-types) | Svelte types | 1.0.6, 2026-12-23 | Works. Uses the older `svelteHTML` namespace; Svelte's documented `SvelteHTMLElements` also worked |
| [`@wc-toolkit/react-wrappers`](https://github.com/wc-toolkit/react-wrappers) | React components | 1.2.14, 2026-12-23 | Handles `false`, `"use client"` and events. Skips property-only fields in its types; no `defer-hydration` |
| [`@wc-toolkit/angular-wrappers`](https://github.com/wc-toolkit/angular-wrappers) | Angular components | 1.0.1, 2026-12-23 (first release 2026-11-14) | **Not usable as is**, see below |
| [`custom-element-vuejs-integration`](https://github.com/break-stuff/cem-tools) | Vue types | 1.4.0, 2025-01-20 | Superseded by `vuejs-types`; its event types rejected `@gopi-change` |
| [Stencil output targets](https://github.com/stenciljs/output-targets) | React, Vue, Angular components | 1.9.0, 0.15.2, 1.6.0, late 2026 | Best maintained, but only for the Stencil compiler. The [Svelte one](https://www.npmjs.com/package/@stencil/svelte-output-target) is deprecated |
| [Lit Labs `gen-wrapper-react`](https://github.com/lit/lit/tree/main/packages/labs/gen-wrapper-react), [`-vue`](https://github.com/lit/lit/tree/main/packages/labs/gen-wrapper-vue) | React and Vue components | 0.3.5, 0.4.2, 2025-12-23 | For Lit components, by their own description; no release for a year |

Version data is from the npm registry. Results are **[tested]** except for Stencil and Lit.

**One-person risk.** The `wc-toolkit` packages share one main author and have very few users (0 to 8 stars each). They are MIT-licensed and run only at build time, so a stalled package can be copied or replaced without affecting users.

**Angular wrapper problem.** With `ssrSafe: true`, inputs for class properties are written as DOM properties. Server HTML had no `value` attribute. In the browser the wrapper set `value` before the lazily loaded class existed, so the accessor was hidden and the attribute was never written, even after later updates **[tested]**. Rule 6 above would repair the browser half but not the server half.

**No Vue or Svelte wrapper generator** for plain custom elements was found. None of the wrapper generators we ran produces form binding. Stencil shows the way: a short hand-written list per form control naming the elements, the property and the event ([Vue `componentModels`](https://stenciljs.com/docs/vue), [Angular `valueAccessorConfigs`](https://stenciljs.com/docs/angular)).

## Thin generated wrapper or types only

| | Types only | Thin generated wrapper |
| --- | --- | --- |
| What users write | `<gopi-tabs>` and documented HTML | `<Tabs>` or `<gopi-tabs>`, in the framework's manner |
| CSS-only components | Copy class names; nothing to type | Typed `<Button variant="...">` |
| Hydration safety | User must load the script after hydration; fails with Suspense | Built in through `defer-hydration` |
| Server HTML | `false` and objects wrong in Vue and Svelte; Angular values missing | Correct |
| Two-way binding | React and Vue only | All four |
| Angular type checking | None | Full |
| User setup | Vue and Angular need settings | None beyond the import |
| Next.js and other server components | User adds `"use client"` | Port carries it ([docs](https://react.dev/reference/rsc/use-client)) |
| Bundle and upkeep | No runtime code; almost no upkeep | A few lines per component; one generator, four templates, tests in four frameworks |
| Exposure to framework changes | Low | Medium; Angular most |
| Mistakes in the description | Wrong hint in the editor | Broken component, so ports need tests |

**Recommendation: wrappers for all four, plus the types.** Types only would be enough for React in a browser-only app. It cannot give Angular type checking, Svelte `bind:`, safe server HTML or typed CSS-only components, which are most of the reason to have a Framework Port. The types come nearly free and serve people who use raw tags.

Suggested shape:

1. **Description:** the manifest from JSDoc, plus a small checked file (or custom JSDoc tags) per component for what the manifest cannot say: root tag, parts, prop-to-class mapping, binding.
2. **Generator:** our own script with one template per framework. The wrapper never contains behavior; that stays in the element.
3. **Output:** React as JavaScript with `"use client"` and `.d.ts`; Vue as render functions, so users need no `isCustomElement`; Svelte as `.svelte` files, [packaged as source](https://svelte.dev/docs/kit/packaging); Angular as components compiled to the [partial format](https://angular.dev/tools/libraries/creating-libraries) that Angular requires for npm. The Angular port therefore needs its own build step.
4. **CDN:** the framework ports only make sense through npm. The CDN carries the plain elements and CSS.

## What stays hand-written

| Per component | Amount |
| --- | --- |
| The element or CSS, with JSDoc | All of it |
| Extra description: root tag, parts, prop-to-class mapping | A few lines |
| Binding: property, event, `value` or `checked` | One line, form controls only |
| Port code | None for most. An escape hatch is needed for compound components (tabs, dialogs, menus) whose parts deserve their own names or typed render props |

Once, not per component: the generator, four templates, the `defer-hydration` base code, the Angular build, and one shared test suite per framework that server-renders, hydrates, updates, reorders and unmounts every component and fails on any warning.

## Decisions for ticket #10

1. Accept the seven rules above, above all "never move or rewrite authored children" and `defer-hydration`.
2. Thin wrappers plus types (recommended), or types only.
3. Where the extra description lives: separate file or JSDoc tags.
4. Minimum versions. Requiring Angular 22 removes `ControlValueAccessor` entirely.
5. Whether the React development warning for attributes the element adds before hydration is acceptable on raw tags. It does not appear with the ports, since they defer.

## What was run

Throwaway projects outside this repository, on Node 24.19 with headless Chromium through Playwright 1.66.1. Versions: React 19.3.1, Vue 3.5.48, Svelte 5.64.0, Angular 22.3.4 (without zone.js, the default), TypeScript 6.0.

1. **Shared children.** Four frameworks (Angular twice: raw tag, and component with `<ng-content>`), eight behaviors (nothing, attributes, append, insert first, fill empty part, wrap, rewrite text, replace), three timings, then six updates. Development and production builds, 240 page runs in total. The two Angular variants behaved the same.
2. **`defer-hydration`** in all four; for React also Suspense, `suppressHydrationWarning`, `dangerouslySetInnerHTML`, `ElementInternals` states and conflicting `open`.
3. **Forms.** A form-associated element with `value` and `checked`: values set by the model, changed by the user, and set again. React, Vue and Svelte also with the element defined late.
4. **Server attributes.** The same nine props through each server renderer; Angular from its prerendered pages.
5. **Manifest and generators.** One plain JavaScript element through both analyzers and the wc-toolkit generators, then type checks with `tsc`, `vue-tsc`, `svelte-check` and `ng build`. The generated Angular wrapper was also prerendered and hydrated.

## Not verified

- **The proposed generator was not built.** Each mechanism was tested with hand-written code of the kind it would emit.
- **Firefox and Safari** were not run. Hydration logic is the framework's own, but script timing can differ.
- **Next.js, Nuxt, SvelteKit, Inertia and React Server Components** were not run. The tests call the same hydration functions these use; Inertia documents `hydrateRoot` for React ([docs](https://laravel.com/inertia/docs/server-side-rendering)).
- **Streaming HTML**, Angular incremental hydration (`@defer`) and Vue lazy hydration were not run. `defer-hydration` should cover them because it works per element.
- **Angular append** passed in our template. Other templates may place a node where the added one sits, so treat it as unsafe.
- **Vue `v-model` on custom elements** works, but we found no documentation for it, so it may change.
- **Older framework versions** (React 18, Angular below 22, Svelte 4) were not tested.
- **Stencil and Lit generators** were judged from their documentation and registry data, not run.
