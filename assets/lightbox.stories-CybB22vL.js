const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/mermaid.core-Dch1weTV.js","assets/rolldown-runtime-DkW27tQK.js","assets/preload-helper-CxdhL0CM.js","assets/iframe-CebBrEM4.js","assets/chunk-7PIQR4A3-BGgO7bU4.js","assets/chunk-IMSF75WX-CGYlPTyG.js","assets/iframe-B2Seb0ut.css","assets/chunk-Y2CYZVJY-C0ErJKbO.js","assets/d3-selection-DxQoCiUA.js","assets/chunk-BG4553SI-CPSQ_T_Z.js","assets/chunk-DQASFODM-AG7Vp5Dj.js","assets/dist-CztjYdyG.js","assets/chunk-6MUBBAK2-Bsny5jrJ.js","assets/chunk-STOXU5M4-xZpl80Av.js","assets/chunk-R3KSYZAL-Dam83iBO.js","assets/chunk-X4PVCEUW-18gl0mIH.js","assets/rough.esm-B_8n_Y7I.js","assets/chunk-AXFCVDMN-y-q37P6P.js","assets/chunk-J5ZVWO5B-CxflFCg1.js","assets/chunk-LEVMRMFU-DH2sUzwd.js","assets/chunk-DUW6YSOI-DesbOE-K.js","assets/chunk-M57EVK23-CvzGZOnb.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./preload-helper-CxdhL0CM.js";import{n as i,t as a}from"./diagrams-ddeMUSI2.js";function o(e=document,{prefix:t=`kd-`,selector:n=`.${t}prose > p > img, .${t}diagram`,labels:r}={}){let i={open:`Open full screen`,close:`Close full screen view`,zoomIn:`Zoom in`,zoomOut:`Zoom out`,image:`image`,diagram:`diagram`,...r},a=Array.from(e.querySelectorAll(n)).filter(e=>!e.classList.contains(`${t}zoomable`)&&x(e)!==null);if(!a.length)return;let o=(e,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`${t}lightbox__button`,r.setAttribute(`aria-label`,e),r.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${n}"/></svg>`,r},c=document.createElement(`dialog`),l=document.createElement(`div`),u=document.createElement(`div`),d=document.createElement(`output`),f=o(i.zoomOut,`M5 12h14`),p=o(i.zoomIn,`M12 5v14M5 12h14`),m=o(i.close,`M18 6 6 18M6 6l12 12`);c.className=`${t}lightbox`,l.className=`${t}lightbox__toolbar`,u.className=`${t}lightbox__content`,u.tabIndex=-1,d.className=`${t}lightbox__level`,d.setAttribute(`aria-live`,`polite`),l.append(f,d,p,m),c.append(l,u),document.body.append(c);let h=null,g=null,_={width:1,height:1},v=0,y=null;m.addEventListener(`click`,()=>c.close()),p.addEventListener(`click`,()=>C(v+1)),f.addEventListener(`click`,()=>C(v-1)),c.addEventListener(`keydown`,e=>{e.key===`+`||e.key===`=`?(e.preventDefault(),C(v+1)):e.key===`-`?(e.preventDefault(),C(v-1)):e.key===`0`&&(e.preventDefault(),C(0))}),u.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&v!==0&&e.button===0&&(y={x:e.clientX,y:e.clientY,left:u.scrollLeft,top:u.scrollTop},u.setPointerCapture(e.pointerId),u.classList.add(`${t}lightbox__content--dragging`))}),u.addEventListener(`pointermove`,e=>{y&&(u.scrollLeft=y.left-(e.clientX-y.x),u.scrollTop=y.top-(e.clientY-y.y))});let b=()=>{y=null,u.classList.remove(`${t}lightbox__content--dragging`)};return u.addEventListener(`pointerup`,b),u.addEventListener(`pointercancel`,b),window.addEventListener(`resize`,()=>{c.open&&w(!1)}),c.addEventListener(`close`,()=>{u.replaceChildren(),g=null,h?.focus()}),a.forEach(e=>{e.classList.add(`${t}zoomable`),e.tabIndex=0,e.setAttribute(`role`,`button`),e.setAttribute(`aria-label`,`${i.open}: ${E(e)}`),e.addEventListener(`click`,()=>S(e)),e.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),S(e))})}),c;function x(e){return e instanceof HTMLImageElement?e:e.querySelector(`svg`)}function S(e){let t=x(e);if(!t)return;let n=t.cloneNode(!0);for(let e of[`style`,`class`,`tabindex`,`role`,`aria-label`])n.removeAttribute(e);if(t instanceof HTMLImageElement)_={width:t.naturalWidth,height:t.naturalHeight};else{let e=t.viewBox.baseVal;_={width:e.width,height:e.height},n.removeAttribute(`width`),n.removeAttribute(`height`)}h=e,g=n,v=0,u.replaceChildren(n),c.setAttribute(`aria-label`,E(e)),c.showModal(),w(!1)}function C(e){let t=Math.min(Math.max(e,0),s.length-1);!g||t===v||(v=t,w(!0))}function w(e){if(!g)return;let n=s[v]??1,r=(u.scrollLeft+u.clientWidth/2)/Math.max(u.scrollWidth,1),i=(u.scrollTop+u.clientHeight/2)/Math.max(u.scrollHeight,1),a=Math.min(u.clientWidth/_.width,u.clientHeight/_.height);g.style.width=`${Math.round(_.width*a*n)}px`,g.style.height=`${Math.round(_.height*a*n)}px`,e&&(u.scrollLeft=r*u.scrollWidth-u.clientWidth/2,u.scrollTop=i*u.scrollHeight-u.clientHeight/2),u.classList.toggle(`${t}lightbox__content--zoomed`,v>0),d.textContent=`${Math.round(n*100)}%`,T(f,v===0,p),T(p,v===s.length-1,f)}function T(e,t,n){t&&document.activeElement===e&&(n.disabled=!1,n.focus()),e.disabled=t}function E(e){return e instanceof HTMLImageElement?e.alt||i.image:e.querySelector(`svg title`)?.textContent||i.diagram}}var s;function c(){return(c=e((()=>{s=[1,1.5,2,3,4]})))()}var l=t({Example:()=>m,Lightbox:()=>_,Targets:()=>g,WithDiagram:()=>h,__namedExportsOrder:()=>v,default:()=>u}),u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),c(),n(),u={title:`Components/Lightbox`,parameters:{layout:`padded`}},d=e=>`<article class="kd-prose kd-measure-xxs">${e}</article>`,f=`<p><img src="./logo_500x500.png" alt="The brand logo on a navy background" width="500" height="500" style="max-height: 14rem;" /></p>`,p=`<figure class="kd-diagram"><pre class="mermaid">flowchart LR
    accTitle: From a click to the full screen view
    A["Click or Enter"] --> B["Full screen view"]
    B -- "Esc" --> A</pre></figure>`,m={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>d(`<p>Click the picture, or focus it and press Enter.</p>${f}`),play:({canvasElement:e})=>{o(e)}},h={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>`<div class="kd-js">${d(p)}</div>`,play:({canvasElement:e})=>a(()=>r(()=>import(`./mermaid.core-Dch1weTV.js`).then(e=>(e.t(),e.n)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])),e).catch(()=>void 0).finally(()=>o(e))},g={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>`<img data-enlarge src="./logo_500x500_circle.png" alt="The round brand logo" width="96" height="96" />`,play:({canvasElement:e})=>{o(e,{selector:`[data-enlarge]`,labels:{open:`Enlarge`,close:`Back to the page`}})}},_={parameters:{docs:{story:{autoplay:!0}}},args:{blur:`6px`,buttonSize:`2.75rem`},argTypes:{blur:{control:`text`},buttonSize:{control:`text`}},render:()=>d(f),play:({canvasElement:e,args:t})=>{let n=o(e);n?.style.setProperty(`--kd-lightbox-blur`,t.blur),n?.style.setProperty(`--kd-lightbox-button-size`,t.buttonSize)}},v=[`Example`,`WithDiagram`,`Targets`,`Lightbox`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => article(\`<p>Click the picture, or focus it and press Enter.</p>\${image}\`),
  play: ({
    canvasElement
  }) => {
    lightbox(canvasElement);
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => \`<div class="kd-js">\${article(diagram)}</div>\`,
  play: ({
    canvasElement
  }) => diagrams(() => import("mermaid"), canvasElement).catch(() => undefined).finally(() => lightbox(canvasElement))
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => \`<img data-enlarge src="./logo_500x500_circle.png" alt="The round brand logo" width="96" height="96" />\`,
  play: ({
    canvasElement
  }) => {
    lightbox(canvasElement, {
      selector: "[data-enlarge]",
      labels: {
        open: "Enlarge",
        close: "Back to the page"
      }
    });
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  args: {
    blur: "6px",
    buttonSize: "2.75rem"
  },
  argTypes: {
    blur: {
      control: "text"
    },
    buttonSize: {
      control: "text"
    }
  },
  render: () => article(image),
  play: ({
    canvasElement,
    args
  }) => {
    const dialog = lightbox(canvasElement);
    dialog?.style.setProperty("--kd-lightbox-blur", args.blur);
    dialog?.style.setProperty("--kd-lightbox-button-size", args.buttonSize);
  }
}`,..._.parameters?.docs?.source}}}})))()}export{y as a,h as i,_ as n,l as o,g as r,m as t};