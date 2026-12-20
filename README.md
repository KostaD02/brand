<h1 align="center">
    <a href="https://www.npmjs.com/package/@kostad/brand" target="_blank">@kostad/brand</a>
</h1>

<p align="center">
    <img src="https://raw.githubusercontent.com/KostaD02/brand/refs/heads/main/public/logo_500x500.png" alt="brand-logo" width="120" height="120" />
    <br />
    <em>The design system for <a href="https://konstantinedatunishvili.com" target="_blank"> Konstantine Datunishvili's</a> projects.</em>
    <br />
</p>

<p align="center">
    <a href="https://github.com/KostaD02/brand/issues">Submit an Issue</a>
    ·
    <a href="https://kostad02.github.io/brand">Storybook</a>
</p>

<p align="center">
  <a href="https://github.com/KostaD02/brand/actions/workflows/ci.yml"><img src="https://github.com/KostaD02/brand/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/@kostad/brand"><img src="https://img.shields.io/npm/v/@kostad/brand" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@kostad/brand"><img src="https://img.shields.io/npm/unpacked-size/@kostad/brand" alt="unpacked size"></a>
</p>

## Install

| Package manager               | Command                     |
| ----------------------------- | --------------------------- |
| [npm](https://www.npmjs.com/) | `npm install @kostad/brand` |
| [pnpm](https://pnpm.io/)      | `pnpm add @kostad/brand`    |
| [yarn](https://yarnpkg.com/)  | `yarn add @kostad/brand`    |
| [bun](https://bun.sh/)        | `bun add @kostad/brand`     |

## Usage

Plain HTML, no tooling. Serve the file from `node_modules` or a CDN:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@kostad/brand/dist/kostad-brand.min.css"
/>
```

With a bundler:

```js
import "@kostad/brand/css"; // minified: "@kostad/brand/css/min"
```

SCSS, if you want the functions and mixins. The `pkg:` prefix needs the Dart Sass package importer:

```scss
@use "pkg:@kostad/brand"; // full stylesheet
@use "pkg:@kostad/brand/scss/api" as brand; // functions and mixins, emits nothing
```

Without the package importer, add `node_modules` to your Sass load paths and point at the file directly: `@use "@kostad/brand/scss/main"`.

Palette colors (`--kd-color-*`) and semantic roles (`--kd-accent`, `--kd-bg`, `--kd-text-*`, `--kd-code-*`) are all custom properties, so repointing a role at a different brand color is a one liner:

```css
:root {
  --kd-accent: var(--kd-color-amber);
  --kd-accent-line: var(--kd-color-amber-deep);
}
```

Raw values live in `@kostad/brand/tokens.json`.

Right-to-left layouts need `dir="rtl"` on `<html>` and nothing else. The stylesheet is written in logical properties, and the handful of places CSS has no logical form (the toggle travel, the select chevron, the list markers, the link underline and the slide animations) read that attribute, so a consumer page mirrors without overrides of its own.

Scroll reveal (`kd-reveal`) and the once-per-session intro (`kd-intro`) need two flags on `<html>` before first paint, and one call once the DOM is parsed:

```html
<script>
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("kd-js");
  }
  try {
    if (sessionStorage.getItem("kd-intro")) {
      document.documentElement.classList.add("kd-no-intro");
    }
    sessionStorage.setItem("kd-intro", "1");
  } catch (error) {}
</script>
```

```js
import { reveal } from "@kostad/brand/js"; // minified: "@kostad/brand/js/min"

reveal();
```

Without a bundler, serve `dist/kostad-brand.min.js` and import it from a `<script type="module">`. The [Effects](https://kostad02.github.io/brand/?path=/docs/utilities-effects--docs) page documents both.

`@kostad/brand/js` holds every script. Each one also ships alone, as `@kostad/brand/js/reveal`, `@kostad/brand/js/diagrams`, `@kostad/brand/js/lightbox` and `@kostad/brand/js/code-copy` (`dist/kostad-brand-<name>.min.js`), for a page that loads files directly and wants only what it uses.

Mermaid diagrams (`kd-diagram`) and the full screen view for article pictures (`kd-lightbox`) each have a script of their own. Mermaid is not bundled, pass a function that loads it:

```html
<figure class="kd-diagram">
  <pre class="mermaid">
flowchart LR
    A["Source"] --> B["Diagram"]
  </pre>
</figure>
```

```js
import { diagrams } from "@kostad/brand/js/diagrams";
import { lightbox } from "@kostad/brand/js/lightbox";

diagrams(() => import("mermaid"))
  .catch((error) => console.error(error))
  .finally(() => lightbox());
```

The [Diagram](https://kostad02.github.io/brand/?path=/docs/components-diagram--docs) and [Lightbox](https://kostad02.github.io/brand/?path=/docs/components-lightbox--docs) pages document both.

A copy button for code blocks (`kd-code-copy`) is one call, there is no markup to write:

```js
import { codeCopy } from "@kostad/brand/js/code-copy";

codeCopy();
```

The [Code copy](https://kostad02.github.io/brand/?path=/docs/components-code-copy--docs) page documents it.

## Development

| Command         | Does                                    |
| --------------- | --------------------------------------- |
| `pnpm build`    | Compiles `scss/` and `js/` into `dist/` |
| `pnpm watch`    | Same, on change                         |
| `pnpm docs:run` | Storybook on port 2222                  |
| `pnpm lint`     | ESLint and Stylelint                    |
| `pnpm format`   | Prettier                                |

## License

[MIT](LICENSE) © Konstantine Datunishvili
