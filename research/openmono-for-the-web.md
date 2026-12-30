# OpenMono for the web

Research for [issue #5](https://github.com/gopibabus/gopi-design-system/issues/5), 2026-12-30. Measured on OpenMono 1.002. Sizes are bytes of WOFF2; KB means 1,000 bytes.

## Short answer

- **It works as the only mono.** Self-host our own subsets, built from the release TTF files. A full style is about 213 KB; a subset with the symbols micrographics need is about 25 KB.
- **Option for #6 and #9: three files, about 74 KB.** Normal 400, Normal 500 and Condensed 500. Two files (Normal 400 and 500) are about 50 KB.
- **The license allows subsets under the name "OpenMono".** There is no Reserved Font Name. The font files stay under OFL 1.1 even though the rest of the package is MIT.
- **Geist needs the least adjustment**: `size-adjust: 98.11%` matches the x-height. Inter needs 95.26%, Hanken Grotesk 105.48%.
- **Small sizes have one real problem: the zero.** On 1x screens at 9 to 11px, its dot fills in and `0` looks like `8`. High-density screens are fine. See [Small labels](#small-labels).

## What exists

| Fact | Status |
|-|-|
| Built on Iosevka (v34.4.0) | Confirmed ([FONTLOG]) |
| 90 styles: nine weights, five widths, upright and italic | Confirmed: the [1.002 release][release] has 90 WOFF2 files |
| No variable font | Confirmed: none in the repo or the release |
| OFL 1.1 | Confirmed ([OFL.txt]) |
| The site serves Latin subsets | Confirmed: each style is split into `latin`, `cyrillic` and `rest` ([fonts.css]) |
| No npm package | **Wrong.** [`@fontsource/openmono`][fontsource] was first published on 2026-12-25 |

**A variable font is not a quick job for us.** Between Regular and Bold, 43 of the 95 ASCII glyphs have a different point structure; between Regular and Condensed, 45 do. The files cannot be merged as they are. Each weight and width we use is another file.

### Why not just use the Fontsource package

`@fontsource/openmono` 6.0.2 is a third-party package, also served by [jsDelivr][jsdelivr] with open CORS. It is good for a prototype, but falls short for us:

- **Normal width only.** No condensed styles.
- **The 17 KB Latin file has no `←` or `→`, box drawing, blocks or shapes.** Those are in the `extra` file, 110 KB more per weight.
- **The optional features are removed**: no `NWID` (one-cell symbols), `cv01` to `cv04` or `zero`. Ligatures (`calt`) remain in the Latin file.

## File sizes

Full files, as released:

| Style | Bytes |
|-|-|
| Regular | 213,524 |
| Medium | 213,532 |
| SemiBold | 213,108 |
| Condensed | 211,052 |
| Condensed Medium | 211,640 |
| Italic | 238,832 |
| All 90 | 20,037,584 (smallest 206,024, largest 239,164) |

Regular, subset with fontTools 4.69.1:

| Characters | Count | With ligatures | Without ligatures |
|-|-|-|-|
| ASCII | 95 | 12,988 | 8,136 |
| Latin-1 and common punctuation | 226 | 17,544 | 12,656 |
| **UI set**: the above plus arrows, math, key symbols, box drawing, blocks and shapes | 456 | **24,804** | 19,816 |
| UI set plus Latin Extended-A | 585 | 27,516 | 22,684 |
| The set openmono.com uses | 714 | 33,152 | 28,180 |

For comparison, openmono.com's own Regular Latin file is 38,832 bytes, because it keeps every layout feature. Ligatures cost about 5 KB per file.

The UI set, with ligatures, by style:

| Width | 400 | 500 | 600 | 700 |
|-|-|-|-|-|
| Normal | 24,792 | 24,848 | 24,592 | 24,500 |
| SemiCondensed | 24,504 | 24,620 | 24,576 | 24,328 |
| Condensed | 24,428 | 24,464 | 24,416 | 24,276 |
| ExtraCondensed | 23,944 | 23,884 | 23,828 | 23,752 |
| UltraCondensed | 23,608 | 23,888 | 23,636 | 23,728 |

Normal Italic 400 is 26,916. Repeat builds differ by a few dozen bytes.

Weight and width barely change the size, so **cost is about 25 KB times the number of styles**.

### Command

```sh
pyftsubset OpenMono-Regular.ttf --flavor=woff2 --output-file=openmono-400.woff2 \
  --name-IDs='*' --notdef-outline \
  --layout-features='ccmp,locl,mark,mkmk,calt,NWID,WWID,cv01,cv04,zero,frac,numr,dnom,lnum,onum' \
  --unicodes='U+20-7E,U+A0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2002,U+2009,U+200B,U+2013-2014,U+2018-201A,U+201C-201E,U+2020-2022,U+2026,U+202F,U+2030,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+2122,U+2190-2199,U+21B5,U+21E7,U+2212,U+2215,U+221E,U+2248,U+2260,U+2264-2265,U+2318,U+2325,U+232B,U+238B,U+23CE,U+2500-257F,U+2580-259F,U+25A0-25CF,U+FFFD'
```

`--name-IDs='*'` keeps the copyright and license text inside each file.

## What to ship

An option, not a decision; #6 and #9 choose.

| Set | Styles | Total |
|-|-|-|
| Small | Normal 400, 500 | 49,640 |
| **Suggested** | Normal 400, 500; Condensed 500 | **74,104** |
| Larger | Suggested plus Normal 600 and Normal Italic 400 | 125,612 |

- **Normal 400**: code and data. **Normal 500**: labels and emphasis. **Condensed 500**: tight micrographic labels, 12.5% narrower.
- Dropping ligatures from the two 500 files brings the suggested set to 64,184.
- For comparison, the variable Latin files of the sans candidates (all weights, upright, Fontsource 6.0.2) are 29,836 for Geist, 49,236 for Inter and 35,724 for Hanken Grotesk.
- Browsers fetch only the faces a page uses. Preload Normal 400 at most.
- If 600 or 700 is not shipped, set `font-synthesis-weight: none` on mono text, so browsers do not draw a fake bold.
- Offer other styles as extra files in the package that nothing loads by default.

### Two things to handle in tokens and CSS

**Symbols are two cells wide by default.** `← → ↑ ↓ … — ● ○ ■ □ ◆ ▲ ⌘` and others are 1,200 units wide, while letters are 600 ([README]). In labels and dot matrices this breaks the grid. `font-feature-settings: "NWID"` makes them one cell; tested in Chrome. `✓` and Braille dots are not in the font at all.

**Ligatures are on by default.** `->` draws as an arrow and `!=` as `≠`. For labels and data, turn them off with `font-feature-settings: "calt" 0`. Both features have to go in one declaration: `"calt" 0, "NWID" 1`.

## License

The [OFL.txt] has three copyright lines (Renzhi Li, Ahmed Hatem, Anomaly) and **declares no Reserved Font Name**. The phrase appears only in the standard license text. [Iosevka's license][iosevka] declares none either.

- **A subset is a Modified Version.** The [OFL FAQ][faq] (2.6) says removing glyphs or features is modification. Condition 3 only forbids modified versions from using a *Reserved* Font Name, so with none declared, our subsets may keep the name "OpenMono".
- **Include the copyright notice and the license** with every copy (condition 2). Put `OFL.txt` beside the fonts in the npm package, which also puts it on the CDN, and keep the notices inside the font files.
- **The fonts cannot be relicensed as MIT** (condition 5). The package README and `LICENSE` should say that the font files are OFL 1.1. If fonts ship in the main package, its `license` field should be `MIT AND OFL-1.1`. A separate fonts package marked `OFL-1.1` is cleaner.
- **Do not sell the fonts by themselves** (condition 1) or use the authors' names to promote our version (condition 4). Credit is fine.
- Geist, Inter and Hanken Grotesk are also OFL 1.1 with no Reserved Font Name, in the license files of their Fontsource packages.

This is a reading of the license, not legal advice. Whether "OpenMono" is a registered trademark was not checked; the font's own trademark field is empty.

## Metrics beside the sans candidates

Weight 400, in units of 1,000 per em. Heights are measured from the drawn `x`, `H`, `d` and `p`.

| | OpenMono | Geist 1.800 | Inter 4.001 | Hanken Grotesk 3.013 |
|-|-|-|-|-|
| x-height | 520 | 530 | 545.9 | 493 |
| Cap height | 690 | 710 | 727.5 | 697 |
| Top of `d` | 740 | 710 | 727.5 | 697 |
| Bottom of `p` | −220 | −150 | −204.1 | −204 |
| Ascent (typo) | 965 | 1,005 | 968.8 | 1,000 |
| Descent (typo) | −285 | −295 | −241.2 | −303 |
| Natural line height | 1.25 | 1.30 | 1.21 | 1.303 |
| Advance of `n` | 600 | 581 | 590.8 | 547 |
| Average advance, a to z | 600 | 533.8 | 536.3 | 503.7 |
| **`size-adjust` to match x-height** | n/a | **98.11%** | **95.26%** | **105.48%** |
| `size-adjust` to match cap height | n/a | 97.18% | 94.84% | 99.00% |
| Inverse: OpenMono to match its x-height | n/a | 101.92% | 104.98% | 94.81% |

OpenMono's heights are the same in every width and weight measured. Its advances are 600, 562, 525, 488 and 450 units from Normal to UltraCondensed.

- **Geist fits best.** Unadjusted, the x-height differs by 0.16px at 16px. One value fits both x-height and cap height to within 1%. We could reasonably ship it with no adjustment.
- **Inter** also adjusts cleanly with one value, but needs a bigger change.
- **Hanken Grotesk** cannot match both: its x-height is low for its cap height. Matching the x-height makes its capitals 6.5% taller than OpenMono's.
- Consider applying the inverse value to OpenMono instead, so body text keeps its nominal size.

`size-adjust` scales the glyphs and all of the font's metrics ([CSS Fonts 5][fonts5]). It works in Chrome 92, Firefox 92 and Safari 17 ([browser data][bcd]). The property `font-size-adjust: 0.52` does a similar job across a whole font stack, in Chrome 127, Firefox 3 and Safari 16.4.

**A vertical quirk.** OpenMono's two sets of line metrics disagree: `hhea` says 965/−220 with a gap of 65, and `typo` says 965/−285 with none. Both total 1.25, but Chrome on macOS uses the first set. A browser using the second would place text about half a pixel higher at 16px. When building subsets, set `hhea` to 965/−285/0 so they agree. The CSS alternative, `descent-override`, needs Safari 27.3.

## Small labels

Rendered in Chrome 159 on macOS at 9 to 12px, weights 400 and 500, all five widths, in light (`#111` on white) and dark (`#f5f5f5` on `#0d0d0d`), with muted gray text in each. These are my readings of the images, not a user test.

### High-density screens (2x)

![OpenMono labels at 9 to 12px in five widths, light and dark, at 2x](openmono-labels-2x.png)

- Normal, SemiCondensed and Condensed are readable from 9px, and comfortable from 10px. `1lI`, `5S`, `8B` and `rn/m` stay distinct.
- ExtraCondensed and UltraCondensed are readable but crowded at 9 and 10px. Use them from 11px, if at all.
- 500 is steadier than 400 in muted gray on white. In dark, 400 already looks heavier.

### Standard screens (1x)

![The zero at 1x at 9 to 13px: dotted, slashed and with the dot removed](openmono-zero-1x.png)

Enlarged twice, so the pixels show.

- **The default dotted zero looks like `8` at 9 and 10px**, and is doubtful at 11px, in Normal and Condensed, light and dark. `100` can read as `188`. At 12px in Normal it is clear; Condensed 500 is still tight.
- **The slashed zero (`cv01` or `zero`) does not fix it.**
- **Removing the dot does.** With the dot's outline deleted from the glyph, `0` and `8` are distinct at every size, even 9px. The cost is that `0` and capital `O` look alike.
- Capital letters hold up at 10px. Lowercase `m` starts to fill in at 9 and 10px, more so in the narrow widths.

### Suggested floor

| Text | Smallest size | Width |
|-|-|-|
| Anything a reader needs, including numbers | 12px | Normal |
| Secondary labels, mostly letters | 11px | Normal or Condensed, 500 |
| Decorative micrographic text, repeated elsewhere | 10px | Normal or Condensed, 500 |

To put numbers below 12px, build the label files with the undotted zero. The license allows it. Give that version its own family name, such as `Gopi Mono`, so it is not mistaken for the original, and keep the dotted zero for code.

**Windows may look worse.** OpenMono 1.002 has no hinting. An [open pull request][pr28] adds it to the TTF files for 1.003 but keeps the WOFF2 files unhinted. Building our own subsets from the 1.003 TTF files would let us keep the hinting, at some cost in size.

## Not verified

- Rendering on Windows, Linux, Firefox and Safari. Only Chrome on macOS was used.
- Legibility with real readers, or with low vision.
- Which vertical metrics Windows browsers pick for OpenMono.
- Trademark status of "OpenMono".
- When 1.003 will ship, and how much its hinting adds to a subset.

## Method

Files came from the [1.002 release zip][release] (SHA-256 `2b07d381…ded1613b`), openmono.com and the npm packages `@fontsource/openmono`, `@fontsource-variable/geist`, `@fontsource-variable/inter` and `@fontsource-variable/hanken-grotesk`, all 6.0.2. The sans fonts were fixed at weight 400 with fontTools before measuring. No font files are in this repo.

[FONTLOG]: https://github.com/anomalyco/openmono/blob/dev/FONTLOG.md
[README]: https://github.com/anomalyco/openmono/blob/dev/README.md
[OFL.txt]: https://github.com/anomalyco/openmono/blob/dev/OFL.txt
[release]: https://github.com/anomalyco/openmono/releases/tag/v1.002
[fonts.css]: https://openmono.com/fonts/OpenMono/fonts.css
[fontsource]: https://www.npmjs.com/package/@fontsource/openmono
[jsdelivr]: https://cdn.jsdelivr.net/npm/@fontsource/openmono@6.0.2/files/openmono-latin-400-normal.woff2
[iosevka]: https://github.com/be5invis/Iosevka/blob/v34.4.0/LICENSE.md
[faq]: https://openfontlicense.org/ofl-faq/
[fonts5]: https://drafts.csswg.org/css-fonts-5/#size-adjust-desc
[bcd]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/font-face.json
[pr28]: https://github.com/anomalyco/openmono/pull/28
