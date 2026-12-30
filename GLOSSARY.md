# Gopi Design System

The design system for Gopibabu Srungavarapu's personal brand: mostly monochrome, inspired by GitHub's Primer, and illustrated with micrographics.

## Language

**Design System**:
The whole product: tokens, components, sections, micrographics, brand assets and their documentation.
_Avoid_: UI kit, component library, framework

**Token**:
A named design decision (color, spacing, type, motion) that components read instead of a raw value.
_Avoid_: Variable, constant

**Theme**:
The set of token values for one color mode at one contrast level: light, dark, and a high-contrast version of each.
_Avoid_: Skin, palette, mode

**Accent**:
The single brand hue, blue, spent in small doses on micrographics, the current selection and focus; it is also the information Status Color.
_Avoid_: Brand color, primary color

**Status Color**:
A hue that says success, danger, attention or information, always together with an icon or text. Only the information hue has a second job, as the Accent.
_Avoid_: Semantic color, alert color

**Component**:
A single reusable interface element with a documented anatomy, states and usage rules.
_Avoid_: Widget, control

**Cell**:
A bordered area of the page that shares its ruled lines with its neighbors, holding one piece of content.
_Avoid_: Card, panel, tile

**Section**:
A full-width part of a page built from components, such as a hero or a call to action.
_Avoid_: Block, marketing component, layout

**Micrographic**:
A small, dense, monochrome graphic made of dots, bars, rings and mono labels, showing either fixed art or real data.
_Avoid_: Illustration, chart, infographic

**Framework Port**:
A package that offers the components in the manner of one framework: React, Vue, Angular or Svelte.
_Avoid_: Wrapper, binding, adapter
