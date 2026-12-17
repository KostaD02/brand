import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({CurrentColor:()=>f,Example:()=>c,IconLink:()=>m,InDock:()=>p,Row:()=>d,Toggle:()=>u,__namedExportsOrder:()=>h,default:()=>r}),r,i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r={title:`Components/Icon Link`},i={mail:`<rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" />`,external:`<path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />`,code:`<path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" />`,bookmark:`<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />`},a=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2Zm0-8h-2V7h2Z" />
</svg>`,o=(e,t=`currentColor`)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,s=(e,t)=>`<a href="#" class="kd-icon-link" aria-label="${e}">${t}</a>`,c={tags:[`!dev`],render:()=>s(`About this project`,a)},l=(e,t,n)=>`<button type="button" class="kd-icon-link" aria-label="${e}" aria-pressed="${n}">${t}</button>`,u={tags:[`!dev`],render:()=>`<div class="kd-d-flex kd-gap-1" role="group" aria-label="View">${l(`Code view`,o(i.code),!0)}${l(`Saved view`,o(i.bookmark),!1)}</div>`},d={tags:[`!dev`],render:()=>s(`Email`,o(i.mail))+s(`Source`,o(i.code))+s(`Saved`,o(i.bookmark))+s(`Live site`,o(i.external))},f={tags:[`!dev`],render:()=>s(`Follows the link colour`,o(i.external))+s(`Frozen at a literal grey`,o(i.external,`#8892b0`))},p={tags:[`!dev`],render:()=>`
<div style="position: relative; height: 16rem; overflow: hidden; border: 1px solid var(--kd-border);">
  <ul class="kd-dock kd-dock--start" style="position: absolute;">
    <li>${s(`Email`,o(i.mail))}</li>
    <li>${s(`Source`,o(i.code))}</li>
    <li>${s(`Live site`,o(i.external))}</li>
  </ul>
</div>
`},m={args:{size:`20px`,padding:`0.625rem`},argTypes:{size:{control:`text`},padding:{control:`text`}},render:({size:e,padding:t})=>`
<a
  href="#"
  class="kd-icon-link"
  style="--kd-icon-link-size: ${e}; --kd-icon-link-padding: ${t};"
  aria-label="Live site"
>
  ${o(i.external)}
</a>
`},h=[`Example`,`Toggle`,`Row`,`CurrentColor`,`InDock`,`IconLink`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => iconLink("About this project", filledIcon)
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:'{\n  tags: ["!dev"],\n  render: () => `<div class="kd-d-flex kd-gap-1" role="group" aria-label="View">${iconButton("Code view", strokedIcon(iconPaths.code), true)}${iconButton("Saved view", strokedIcon(iconPaths.bookmark), false)}</div>`\n}',...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => iconLink("Email", strokedIcon(iconPaths.mail)) + iconLink("Source", strokedIcon(iconPaths.code)) + iconLink("Saved", strokedIcon(iconPaths.bookmark)) + iconLink("Live site", strokedIcon(iconPaths.external))
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => iconLink("Follows the link colour", strokedIcon(iconPaths.external)) + iconLink("Frozen at a literal grey", strokedIcon(iconPaths.external, "#8892b0"))
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["!dev"],
  render: () => \`
<div style="position: relative; height: 16rem; overflow: hidden; border: 1px solid var(--kd-border);">
  <ul class="kd-dock kd-dock--start" style="position: absolute;">
    <li>\${iconLink("Email", strokedIcon(iconPaths.mail))}</li>
    <li>\${iconLink("Source", strokedIcon(iconPaths.code))}</li>
    <li>\${iconLink("Live site", strokedIcon(iconPaths.external))}</li>
  </ul>
</div>
\`
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: "20px",
    padding: "0.625rem"
  },
  argTypes: {
    size: {
      control: "text"
    },
    padding: {
      control: "text"
    }
  },
  render: ({
    size,
    padding
  }) => \`
<a
  href="#"
  class="kd-icon-link"
  style="--kd-icon-link-size: \${size}; --kd-icon-link-padding: \${padding};"
  aria-label="Live site"
>
  \${strokedIcon(iconPaths.external)}
</a>
\`
}`,...m.parameters?.docs?.source}}}})))()}export{u as a,d as i,c as n,n as o,p as r,g as s,f as t};