import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,r as n}from"./react-Bl2r1tuC.js";import{a as r}from"./chunk-W22LQPXL-EGASGoRO.js";import{n as i,o as a,s as o}from"./blocks-C5v--eEG.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./diagram.stories-gP-G4vhv.js";function p(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{of:s}),`
`,(0,h.jsx)(n.h1,{id:`diagram`,children:`Diagram`}),`
`,(0,h.jsxs)(n.p,{children:[`A `,(0,h.jsx)(n.a,{href:`https://mermaid.js.org`,rel:`nofollow`,children:`Mermaid`}),` diagram drawn in the browser and coloured from the brand
tokens. The source sits in the page as text, `,(0,h.jsx)(n.code,{children:`diagrams()`}),` turns it into an SVG, and the
figure keeps that text readable whenever the drawing does not happen.`]}),`
`,(0,h.jsx)(n.h2,{id:`example`,children:`Example`}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsxs)(n.p,{children:[`The markup is a `,(0,h.jsx)(n.code,{children:`figure`}),` with `,(0,h.jsx)(n.code,{children:`kd-diagram`}),` around the `,(0,h.jsx)(n.code,{children:`pre class="mermaid"`}),` block Mermaid
itself expects:`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-html`,children:`<figure class="kd-diagram">
  <pre class="mermaid">
flowchart LR
    T["Tokens"] --> E["Elements"]
  </pre>
</figure>
`})}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[`Escape the source like any other text in HTML. A markdown pipeline does that for you when
it renders a fenced `,(0,h.jsx)(n.code,{children:`mermaid`}),` block into this markup.`]}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`drawing`,children:`Drawing`}),`
`,(0,h.jsxs)(n.p,{children:[`Mermaid is not part of this package. `,(0,h.jsx)(n.code,{children:`diagrams()`}),` takes a function that loads it, and calls
that function only when the page holds a diagram, so a page without one never downloads the
library.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`import { diagrams } from "@kostad/brand/js/diagrams";

diagrams(() => import("mermaid"));
`})}),`
`,(0,h.jsxs)(n.p,{children:[`Without a bundler, serve `,(0,h.jsx)(n.code,{children:`dist/kostad-brand-diagrams.min.js`}),` and Mermaid's ESM build, and
import both by their address:`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`import { diagrams } from "/vendor/kostad-brand/kostad-brand-diagrams.min.js";

diagrams(() => import("/vendor/mermaid/mermaid.esm.min.mjs"));
`})}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`@kostad/brand/js`}),` exports `,(0,h.jsx)(n.code,{children:`diagrams`}),` as well, next to every other script. The entry of
its own is for a page that should not download the rest.`]}),`
`]}),`
`,(0,h.jsxs)(n.p,{children:[`The loader may resolve to the module or to the Mermaid object itself. Drawing waits for
`,(0,h.jsx)(n.code,{children:`document.fonts.ready`}),` first, because labels are measured once and a late web font would
leave them cut.`]}),`
`,(0,h.jsx)(n.h2,{id:`colours`,children:`Colours`}),`
`,(0,h.jsxs)(n.p,{children:[`The diagram is drawn with Mermaid's `,(0,h.jsx)(n.code,{children:`base`}),` theme and a stylesheet that points nodes, edges,
labels and clusters at the theme roles: `,(0,h.jsx)(n.code,{children:`--kd-bg-elevated`}),`, `,(0,h.jsx)(n.code,{children:`--kd-accent`}),`,
`,(0,h.jsx)(n.code,{children:`--kd-border-strong`}),`, `,(0,h.jsx)(n.code,{children:`--kd-text-bright`}),` and `,(0,h.jsx)(n.code,{children:`--kd-text-muted`}),`. They are custom properties
inside the SVG, so switching the theme recolours a drawn diagram with no redraw. Try the
Theme control in the toolbar above.`]}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsx)(n.p,{children:`The stylesheet is written for flowcharts. Other diagram types draw, but keep more of
Mermaid's own look.`}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`before-and-without-the-drawing`,children:`Before and without the drawing`}),`
`,(0,h.jsx)(n.p,{children:`With no JavaScript the block is never drawn, and the source reads as a code block:`}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsxs)(n.p,{children:[`With `,(0,h.jsx)(n.code,{children:`kd-js`}),` on `,(0,h.jsx)(n.code,{children:`<html>`}),`, the same flag `,(0,h.jsx)(n.a,{href:`?path=/docs/utilities-effects--docs`,children:`scroll reveal`}),`
uses, the source is hidden while the script is on its way and the figure reserves
`,(0,h.jsx)(n.code,{children:`--kd-diagram-min-height`}),`, so the text does not flash before the picture replaces it.`]}),`
`,(0,h.jsxs)(n.p,{children:[`If loading or drawing fails, every block that did not get its SVG is marked `,(0,h.jsx)(n.code,{children:`data-failed`}),`
and shows its source again. The promise rejects with the original error, so the page decides
what to do with it:`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`diagrams(() => import("mermaid")).catch((error) => console.error(error));
`})}),`
`,(0,h.jsx)(i,{of:d}),`
`,(0,h.jsx)(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,h.jsxs)(n.p,{children:[`Give each diagram an `,(0,h.jsx)(n.code,{children:`accTitle`}),` and, when the picture says more than its labels, an
`,(0,h.jsx)(n.code,{children:`accDescr`}),`. Mermaid writes them into the SVG as `,(0,h.jsx)(n.code,{children:`title`}),` and `,(0,h.jsx)(n.code,{children:`desc`}),`, and
`,(0,h.jsx)(n.a,{href:`?path=/docs/components-lightbox--docs`,children:`Lightbox`}),` names its full screen view after the
title.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{children:`flowchart LR
    accTitle: How a request reaches the service
    accDescr: The browser talks to the edge, the edge pushes the request down the tunnel.
`})}),`
`,(0,h.jsx)(n.h2,{id:`options`,children:`Options`}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`diagrams(load, root, options)`}),`. `,(0,h.jsx)(n.code,{children:`root`}),` is where to look for blocks, `,(0,h.jsx)(n.code,{children:`document`}),` by default.
A block Mermaid has already drawn is skipped, so calling it again for content added later is
safe.`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`selector`}),`: which elements hold a source, `,(0,h.jsx)(n.code,{children:`pre.mermaid`}),` by default.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`config`}),`: merged over the defaults passed to `,(0,h.jsx)(n.code,{children:`mermaid.initialize`}),`, key by key at the top
level. The defaults turn `,(0,h.jsx)(n.code,{children:`startOnLoad`}),` off, set `,(0,h.jsx)(n.code,{children:`securityLevel: "strict"`}),`, take the font
from `,(0,h.jsx)(n.code,{children:`--kd-font-secondary`}),`, and draw labels as SVG text rather than HTML.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`prefix`}),`: for a build compiled with a different `,(0,h.jsx)(n.code,{children:`$prefix`}),`.`]}),`
`]}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsx)(n.p,{children:`Labels are SVG text on purpose. Mermaid measures HTML labels outside the article, where
prose sizes do not apply, and they came out narrower than the text they hold.`}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`customising`,children:`Customising`}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`--kd-diagram-min-height`}),` is the space kept while a diagram is being drawn, `,(0,h.jsx)(n.code,{children:`12rem`}),` by
default. Set it near the height of the finished picture to keep the page from shifting.`]}),`
`,(0,h.jsx)(i,{of:f})]})}function m(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,h.jsx)(n,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=r(),n(),o(),u()})))()}g();export{m as default};