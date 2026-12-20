import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,r as n}from"./react-Bl2r1tuC.js";import{a as r}from"./chunk-W22LQPXL-EGASGoRO.js";import{n as i,o as a,s as o}from"./blocks-BTw019Kk.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./lightbox.stories-CfqzMIIQ.js";function p(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{of:u}),`
`,(0,h.jsx)(n.h1,{id:`lightbox`,children:`Lightbox`}),`
`,(0,h.jsxs)(n.p,{children:[`A full screen view for the pictures in an article. `,(0,h.jsx)(n.code,{children:`lightbox()`}),` makes each one a button, and
opens it in a native `,(0,h.jsx)(n.code,{children:`dialog`}),` with zoom controls. The stylesheet draws the view, the script
is one call.`]}),`
`,(0,h.jsx)(n.h2,{id:`example`,children:`Example`}),`
`,(0,h.jsx)(i,{of:f}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`import { lightbox } from "@kostad/brand/js/lightbox";

lightbox();
`})}),`
`,(0,h.jsxs)(n.p,{children:[`Without a bundler the file is `,(0,h.jsx)(n.code,{children:`dist/kostad-brand-lightbox.min.js`}),`. `,(0,h.jsx)(n.code,{children:`@kostad/brand/js`}),`
exports `,(0,h.jsx)(n.code,{children:`lightbox`}),` too, together with every other script.`]}),`
`,(0,h.jsxs)(n.p,{children:[`There is no markup to write. By default the call picks up every image that is the direct
child of a paragraph inside `,(0,h.jsx)(n.code,{children:`kd-prose`}),`, which is what a markdown pipeline emits for
`,(0,h.jsx)(n.code,{children:`![alt](src)`}),`, and every drawn `,(0,h.jsx)(n.a,{href:`?path=/docs/components-diagram--docs`,children:`Diagram`}),`. An image
placed any other way, a hero above the text for example, is left alone.`]}),`
`,(0,h.jsx)(n.h2,{id:`what-a-picture-gets`,children:`What a picture gets`}),`
`,(0,h.jsxs)(n.p,{children:[`Each target receives `,(0,h.jsx)(n.code,{children:`kd-zoomable`}),`, `,(0,h.jsx)(n.code,{children:`role="button"`}),`, `,(0,h.jsx)(n.code,{children:`tabindex="0"`}),` and an `,(0,h.jsx)(n.code,{children:`aria-label`}),` of
`,(0,h.jsx)(n.code,{children:`Open full screen:`}),` followed by its name: the `,(0,h.jsx)(n.code,{children:`alt`}),` of an image, the `,(0,h.jsx)(n.code,{children:`accTitle`}),` of a
diagram. A click, Enter or Space opens the view.`]}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[`Write the `,(0,h.jsx)(n.code,{children:`alt`}),` as usual. It names the button and the dialog, and an image with none is
announced as just "image".`]}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`the-view`,children:`The view`}),`
`,(0,h.jsxs)(n.p,{children:[`One `,(0,h.jsx)(n.code,{children:`dialog.kd-lightbox`}),` is appended to `,(0,h.jsx)(n.code,{children:`body`}),` and opened with `,(0,h.jsx)(n.code,{children:`showModal()`}),`, so the
browser supplies the top layer, the focus trap and Esc.`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsx)(n.li,{children:`The close button and Esc close it. A click outside the picture does not.`}),`
`,(0,h.jsx)(n.li,{children:`Focus returns to the picture that opened it.`}),`
`,(0,h.jsxs)(n.li,{children:[`The page behind does not scroll: `,(0,h.jsx)(n.code,{children:`html:has(.kd-lightbox[open])`}),` gets `,(0,h.jsx)(n.code,{children:`overflow: hidden`}),`.`]}),`
`,(0,h.jsxs)(n.li,{children:[`The picture starts fitted to the screen at 100% and zooms through 150%, 200%, 300% and
400% with the buttons, or with `,(0,h.jsx)(n.code,{children:`+`}),`, `,(0,h.jsx)(n.code,{children:`-`}),` and `,(0,h.jsx)(n.code,{children:`0`}),` on the keyboard.`]}),`
`,(0,h.jsx)(n.li,{children:`Once zoomed, a mouse drags the picture around. A touch screen pans it natively.`}),`
`]}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsx)(n.p,{children:`A zoom button that reaches its limit is disabled, and a disabled button cannot keep
focus. Focus moves to the other zoom button first, otherwise it would fall back to the
page and the keys would stop reaching the dialog.`}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`with-diagrams`,children:`With diagrams`}),`
`,(0,h.jsxs)(n.p,{children:[`A diagram is only a target once it is drawn, so call `,(0,h.jsx)(n.code,{children:`lightbox()`}),` after `,(0,h.jsx)(n.code,{children:`diagrams()`}),` has
settled. `,(0,h.jsx)(n.code,{children:`finally`}),` covers both outcomes: a diagram that failed stays text, and the images
still get their full screen view.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`import { diagrams } from "@kostad/brand/js/diagrams";
import { lightbox } from "@kostad/brand/js/lightbox";

diagrams(() => import("mermaid"))
  .catch((error) => console.error(error))
  .finally(() => lightbox());
`})}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(n.h2,{id:`options`,children:`Options`}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`lightbox(root, options)`}),`. `,(0,h.jsx)(n.code,{children:`root`}),` is where to look for targets, `,(0,h.jsx)(n.code,{children:`document`}),` by default. The
call returns the `,(0,h.jsx)(n.code,{children:`dialog`}),`, or `,(0,h.jsx)(n.code,{children:`undefined`}),` when it found nothing to enlarge and added
nothing to the page. A target that is already wired is skipped.`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`selector`}),`: which elements open the view. An `,(0,h.jsx)(n.code,{children:`img`}),` is shown as it is, any other element
is searched for an `,(0,h.jsx)(n.code,{children:`svg`}),`.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`labels`}),`: the texts read by a screen reader, for a page that is not in English. `,(0,h.jsx)(n.code,{children:`open`}),`,
`,(0,h.jsx)(n.code,{children:`close`}),`, `,(0,h.jsx)(n.code,{children:`zoomIn`}),`, `,(0,h.jsx)(n.code,{children:`zoomOut`}),`, and the fallback names `,(0,h.jsx)(n.code,{children:`image`}),` and `,(0,h.jsx)(n.code,{children:`diagram`}),`.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`prefix`}),`: for a build compiled with a different `,(0,h.jsx)(n.code,{children:`$prefix`}),`.`]}),`
`]}),`
`,(0,h.jsx)(i,{of:d}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`lightbox(document, {
  selector: "[data-enlarge]",
  labels: { open: "Enlarge", close: "Back to the page" },
});
`})}),`
`,(0,h.jsx)(n.h2,{id:`customising`,children:`Customising`}),`
`,(0,h.jsxs)(n.p,{children:[`Three properties are declared on the dialog. `,(0,h.jsx)(n.code,{children:`--kd-lightbox-bg`}),` is the layer over the page,
`,(0,h.jsx)(n.code,{children:`--kd-bg-alpha`}),` by default, and `,(0,h.jsx)(n.code,{children:`--kd-lightbox-blur`}),` how much of the page shows through it.
`,(0,h.jsx)(n.code,{children:`--kd-lightbox-button-size`}),` is the side of the round controls, `,(0,h.jsx)(n.code,{children:`2.75rem`}),` so they stay a
comfortable touch target.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-css`,children:`.kd-lightbox {
  --kd-lightbox-blur: 12px;
}
`})}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[`Set them on `,(0,h.jsx)(n.code,{children:`.kd-lightbox`}),` itself. The dialog declares its own values, so a value set on
`,(0,h.jsx)(n.code,{children:`:root`}),` or `,(0,h.jsx)(n.code,{children:`body`}),` is not inherited past them.`]}),`
`]})]})}function m(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,h.jsx)(n,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=r(),n(),o(),s()})))()}g();export{m as default};