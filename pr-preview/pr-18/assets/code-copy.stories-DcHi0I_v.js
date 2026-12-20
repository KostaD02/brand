import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";function n(e=document,{prefix:t=`kd-`,selector:n=`pre`,labels:a}={}){if(!(`clipboard`in navigator))return[];let o={copy:`Copy code`,copied:`Copied`,failed:`Could not copy`,...a},s=Array.from(e.querySelectorAll(n)).flatMap(e=>{let n=e.querySelector(`:scope > code`);return n&&!e.classList.contains(`${t}code-copy`)?[{block:e,code:n}]:[]});if(!s.length)return[];let c=document.createElement(`span`);return c.className=`${t}visually-hidden`,c.setAttribute(`role`,`status`),document.body.append(c),s.map(({block:e,code:n})=>{let a=document.createElement(`button`),s,l=e=>{a.classList.toggle(`${t}code-copy__button--copied`,e===`copied`),a.classList.toggle(`${t}code-copy__button--failed`,e===`failed`),a.querySelector(`path`)?.setAttribute(`d`,i[e]),c.textContent=e===`copy`?``:o[e],window.clearTimeout(s),e!==`copy`&&(s=window.setTimeout(()=>l(`copy`),r))};return a.type=`button`,a.className=`${t}code-copy__button`,a.setAttribute(`aria-label`,o.copy),a.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${i.copy}"/></svg>`,a.addEventListener(`click`,()=>{navigator.clipboard.writeText(n.textContent.replace(/\n$/,``)).then(()=>l(`copied`),()=>l(`failed`))}),e.classList.add(`${t}code-copy`),e.append(a),a})}var r,i;function a(){return(a=e((()=>{r=2e3,i={copy:`M9 9h11v11H9zM5 15H4V4h11v1`,copied:`m5 12.5 4.5 4.5L19 7.5`,failed:`M18 6 6 18M6 6l12 12`}})))()}var o=t({Blocks:()=>f,CodeCopy:()=>m,Example:()=>d,Targets:()=>p,__namedExportsOrder:()=>h,default:()=>s}),s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),s={title:`Components/Code copy`,parameters:{layout:`padded`}},c=e=>`<article class="kd-prose kd-measure-xxs">${e}</article>`,l=`<pre><code class="hljs language-bash">docker compose up -d
</code></pre>`,u=`<pre><code class="hljs language-yaml"><span class="hljs-attr">services:</span>
  <span class="hljs-attr">app:</span>
    <span class="hljs-attr">image:</span> <span class="hljs-string">nginx:alpine</span>
    <span class="hljs-attr">restart:</span> <span class="hljs-string">unless-stopped</span>
</code></pre>`,d={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>c(`<p>Hover a block, or reach it with Tab, and press the button.</p>${l}`),play:({canvasElement:e})=>{n(e)}},f={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>c(`${u}<figure class="kd-diagram"><pre class="mermaid">flowchart LR
    A["A diagram source"] --> B["No button"]</pre></figure>`),play:({canvasElement:e})=>{n(e)}},p={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>c(`${l.replace(`<pre>`,`<pre data-copy>`)}<pre><code>left alone</code></pre>`),play:({canvasElement:e})=>{n(e,{selector:`[data-copy]`,labels:{copy:`Copy the command`,copied:`Command copied`}})}},m={parameters:{docs:{story:{autoplay:!0}}},args:{size:`2rem`,offset:`0.5rem`},argTypes:{size:{control:`text`},offset:{control:`text`}},render:()=>c(`${l}${u}`),play:({canvasElement:e,args:t})=>{n(e),e.querySelectorAll(`.kd-code-copy`).forEach(e=>{e.style.setProperty(`--kd-code-copy-size`,t.size),e.style.setProperty(`--kd-code-copy-offset`,t.offset)})}},h=[`Example`,`Blocks`,`Targets`,`CodeCopy`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => article(\`<p>Hover a block, or reach it with Tab, and press the button.</p>\${command}\`),
  play: ({
    canvasElement
  }) => {
    codeCopy(canvasElement);
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => article(\`\${file}<figure class="kd-diagram"><pre class="mermaid">flowchart LR
    A["A diagram source"] --> B["No button"]</pre></figure>\`),
  play: ({
    canvasElement
  }) => {
    codeCopy(canvasElement);
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => article(\`\${command.replace("<pre>", "<pre data-copy>")}<pre><code>left alone</code></pre>\`),
  play: ({
    canvasElement
  }) => {
    codeCopy(canvasElement, {
      selector: "[data-copy]",
      labels: {
        copy: "Copy the command",
        copied: "Command copied"
      }
    });
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  args: {
    size: "2rem",
    offset: "0.5rem"
  },
  argTypes: {
    size: {
      control: "text"
    },
    offset: {
      control: "text"
    }
  },
  render: () => article(\`\${command}\${file}\`),
  play: ({
    canvasElement,
    args
  }) => {
    codeCopy(canvasElement);
    canvasElement.querySelectorAll<HTMLElement>(".kd-code-copy").forEach(block => {
      block.style.setProperty("--kd-code-copy-size", args.size);
      block.style.setProperty("--kd-code-copy-offset", args.offset);
    });
  }
}`,...m.parameters?.docs?.source}}}})))()}export{o as a,p as i,m as n,g as o,d as r,f as t};