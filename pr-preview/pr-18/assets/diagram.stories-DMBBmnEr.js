const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/mermaid.core-DnST3bE8.js","assets/rolldown-runtime-DkW27tQK.js","assets/preload-helper-DmZUblN9.js","assets/iframe-B06DK6oM.js","assets/chunk-7PIQR4A3-BGgO7bU4.js","assets/chunk-IMSF75WX-CGYlPTyG.js","assets/iframe-CLy0uK86.css","assets/chunk-Y2CYZVJY-C0ErJKbO.js","assets/d3-selection-DxQoCiUA.js","assets/chunk-BG4553SI-DobG2YIJ.js","assets/chunk-DQASFODM-B60TqQOO.js","assets/dist-CztjYdyG.js","assets/chunk-6MUBBAK2-Zd72UGAT.js","assets/chunk-STOXU5M4-DBtmcL7G.js","assets/chunk-R3KSYZAL-smsFraTe.js","assets/chunk-X4PVCEUW-clFQ2bqo.js","assets/rough.esm-B_8n_Y7I.js","assets/chunk-AXFCVDMN-ESN3FMwR.js","assets/chunk-J5ZVWO5B-CxflFCg1.js","assets/chunk-LEVMRMFU-DgJHh1p8.js","assets/chunk-DUW6YSOI-DesbOE-K.js","assets/chunk-M57EVK23-JxHampzP.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./preload-helper-DmZUblN9.js";import{n as i,t as a}from"./diagrams-ddeMUSI2.js";var o=t({Diagram:()=>h,Example:()=>f,Failed:()=>m,Source:()=>p,__namedExportsOrder:()=>g,default:()=>s}),s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),n(),s={title:`Components/Diagram`,parameters:{layout:`padded`}},c=(e=`LR`)=>`flowchart ${e}
    accTitle: How the layers of the stylesheet build on each other
    accDescr: Tokens feed the elements layer, elements feed the components, and a page adds utilities on top.
    T["Tokens"] --> E["Elements"]
    E --> C["Components"]

    subgraph page["Your page"]
        C -- "composed with" --> U["Utilities"]
    end`,l=(e,t=``)=>`<figure class="kd-diagram"${t?` style="${t}"`:``}><pre class="mermaid">${c(e)}</pre></figure>`,u=e=>`<div class="kd-js">${e}</div>`,d=({canvasElement:e})=>a(()=>r(()=>import(`./mermaid.core-DnST3bE8.js`).then(e=>(e.t(),e.n)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])),e),f={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>u(l()),play:d},p={tags:[`!dev`],render:()=>l()},m={tags:[`!dev`],parameters:{docs:{story:{autoplay:!0}}},render:()=>u(l()),play:({canvasElement:e})=>a(()=>Promise.reject(Error(`The diagram library did not load`)),e).catch(()=>void 0)},h={parameters:{docs:{story:{autoplay:!0}}},args:{direction:`LR`,minHeight:`12rem`},argTypes:{direction:{control:`inline-radio`,options:[`LR`,`TB`]},minHeight:{control:`text`}},render:({direction:e,minHeight:t})=>u(l(e,`--kd-diagram-min-height: ${t};`)),play:d},g=[`Example`,`Source`,`Failed`,`Diagram`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => scripted(figure()),
  play: draw
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => figure()
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  render: () => scripted(figure()),
  play: ({
    canvasElement
  }) => diagrams(() => Promise.reject(new Error("The diagram library did not load")), canvasElement).catch(() => undefined)
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        autoplay: true
      }
    }
  },
  args: {
    direction: "LR",
    minHeight: "12rem"
  },
  argTypes: {
    direction: {
      control: "inline-radio",
      options: ["LR", "TB"]
    },
    minHeight: {
      control: "text"
    }
  },
  render: ({
    direction,
    minHeight
  }) => scripted(figure(direction, \`--kd-diagram-min-height: \${minHeight};\`)),
  play: draw
}`,...h.parameters?.docs?.source}}}})))()}export{o as a,p as i,f as n,_ as o,m as r,h as t};