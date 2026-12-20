import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,r as n}from"./react-Bl2r1tuC.js";import{a as r}from"./chunk-W22LQPXL-EGASGoRO.js";import{n as i,o as a,s as o}from"./blocks-B0OPbdwa.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./code-copy.stories-DcHi0I_v.js";function p(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{of:s}),`
`,(0,h.jsx)(n.h1,{id:`code-copy`,children:`Code copy`}),`
`,(0,h.jsxs)(n.p,{children:[`A copy button for code blocks. `,(0,h.jsx)(n.code,{children:`codeCopy()`}),` finds each block and adds a button to its
corner, a click puts the code on the clipboard. The stylesheet draws the button, the script
is one call.`]}),`
`,(0,h.jsx)(n.h2,{id:`example`,children:`Example`}),`
`,(0,h.jsx)(i,{of:d}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`import { codeCopy } from "@kostad/brand/js/code-copy";

codeCopy();
`})}),`
`,(0,h.jsxs)(n.p,{children:[`Without a bundler the file is `,(0,h.jsx)(n.code,{children:`dist/kostad-brand-code-copy.min.js`}),`. `,(0,h.jsx)(n.code,{children:`@kostad/brand/js`}),`
exports `,(0,h.jsx)(n.code,{children:`codeCopy`}),` too, together with every other script.`]}),`
`,(0,h.jsxs)(n.p,{children:[`There is no markup to write. By default the call picks up every `,(0,h.jsx)(n.code,{children:`pre`}),` that has a `,(0,h.jsx)(n.code,{children:`code`}),`
element as its direct child, which is what a markdown pipeline emits for a fenced block.`]}),`
`,(0,h.jsx)(n.h2,{id:`what-a-block-gets`,children:`What a block gets`}),`
`,(0,h.jsxs)(n.p,{children:[`Each block receives `,(0,h.jsx)(n.code,{children:`kd-code-copy`}),` and one `,(0,h.jsx)(n.code,{children:`button.kd-code-copy__button`}),` after its `,(0,h.jsx)(n.code,{children:`code`}),`.
The button is named `,(0,h.jsx)(n.code,{children:`Copy code`}),` and shows an icon only.`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsx)(n.li,{children:`With a mouse the button appears while the pointer is over the block, so it never covers
code that is only being read. Tab reaches it too, and focus shows it.`}),`
`,(0,h.jsx)(n.li,{children:`A touch screen has no hover, so there the button is always visible. The block gets room
after its last character, and a long first line scrolls out from under the button.`}),`
`,(0,h.jsx)(n.li,{children:`After a click the icon turns into a check mark for two seconds. A copy the browser
refused shows a cross in the danger colour.`}),`
`,(0,h.jsxs)(n.li,{children:[`The result is also written to a visually hidden `,(0,h.jsx)(n.code,{children:`role="status"`}),` element that the call
appends to `,(0,h.jsx)(n.code,{children:`body`}),`, so a screen reader announces `,(0,h.jsx)(n.code,{children:`Copied`}),` or `,(0,h.jsx)(n.code,{children:`Could not copy`}),`.`]}),`
`]}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsx)(n.p,{children:`A fenced block ends with a line break, and a line break pasted into a terminal runs the
command before it can be read. That last line break is left out of the copy, the breaks
between the lines of a longer block stay.`}),`
`]}),`
`,(0,h.jsxs)(n.p,{children:[`The copy is the text of the `,(0,h.jsx)(n.code,{children:`code`}),` element, so the `,(0,h.jsx)(n.code,{children:`span`}),` elements of a highlighter do not
get in the way and what lands on the clipboard is what is on the screen.`]}),`
`,(0,h.jsx)(n.h2,{id:`what-is-left-alone`,children:`What is left alone`}),`
`,(0,h.jsxs)(n.p,{children:[`A `,(0,h.jsx)(n.code,{children:`pre`}),` without a `,(0,h.jsx)(n.code,{children:`code`}),` child is not a code block here. That covers the source of a
`,(0,h.jsx)(n.a,{href:`?path=/docs/components-diagram--docs`,children:`Diagram`}),` and the drawn diagram that replaces it.`]}),`
`,(0,h.jsx)(i,{of:f}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[`The Clipboard API only exists in a secure context: HTTPS, or `,(0,h.jsx)(n.code,{children:`localhost`}),`. On a page served
over plain HTTP the call adds nothing, a button that can only fail is worse than none.`]}),`
`]}),`
`,(0,h.jsx)(n.h2,{id:`options`,children:`Options`}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`codeCopy(root, options)`}),`. `,(0,h.jsx)(n.code,{children:`root`}),` is where to look for blocks, `,(0,h.jsx)(n.code,{children:`document`}),` by default. The
call returns the buttons it added, an empty array when there was nothing to do. A block
that is already wired is skipped, so it is safe to call again after new content arrives.`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`selector`}),`: which blocks get a button, `,(0,h.jsx)(n.code,{children:`pre`}),` by default. Each one still needs a `,(0,h.jsx)(n.code,{children:`code`}),`
element as its direct child.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`labels`}),`: the texts read by a screen reader, for a page that is not in English. `,(0,h.jsx)(n.code,{children:`copy`}),`
names the button, `,(0,h.jsx)(n.code,{children:`copied`}),` and `,(0,h.jsx)(n.code,{children:`failed`}),` are announced after a click.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`prefix`}),`: for a build compiled with a different `,(0,h.jsx)(n.code,{children:`$prefix`}),`.`]}),`
`]}),`
`,(0,h.jsx)(i,{of:c}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-js`,children:`codeCopy(document, {
  selector: "[data-copy]",
  labels: { copy: "Copy the command", copied: "Command copied" },
});
`})}),`
`,(0,h.jsx)(n.h2,{id:`customising`,children:`Customising`}),`
`,(0,h.jsxs)(n.p,{children:[`Two properties are declared on the block. `,(0,h.jsx)(n.code,{children:`--kd-code-copy-size`}),` is the side of the button,
`,(0,h.jsx)(n.code,{children:`2rem`}),` so it fits next to a single line of code. `,(0,h.jsx)(n.code,{children:`--kd-code-copy-offset`}),` is its distance
from the corner, and the reachable area extends past the button by the same amount, which
makes the default touch target `,(0,h.jsx)(n.code,{children:`3rem`}),`.`]}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-css`,children:`.kd-code-copy {
  --kd-code-copy-size: 2.5rem;
}
`})}),`
`,(0,h.jsx)(i,{of:l}),`
`,(0,h.jsxs)(n.blockquote,{children:[`
`,(0,h.jsxs)(n.p,{children:[`Set them on `,(0,h.jsx)(n.code,{children:`.kd-code-copy`}),` itself. The block declares its own values, so a value set on
`,(0,h.jsx)(n.code,{children:`:root`}),` or `,(0,h.jsx)(n.code,{children:`body`}),` is not inherited past them.`]}),`
`]}),`
`,(0,h.jsx)(n.p,{children:`The button is not printed.`})]})}function m(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,h.jsx)(n,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=r(),n(),o(),u()})))()}g();export{m as default};