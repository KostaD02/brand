import{n as e}from"./rolldown-runtime-DkW27tQK.js";async function t(e,t=document,{prefix:r=`kd-`,selector:i=`pre.mermaid`,config:a={}}={}){let o=Array.from(t.querySelectorAll(i)).filter(e=>!e.hasAttribute(`data-processed`));if(o.length)try{await document.fonts.ready;let t=await e(),i=`default`in t?t.default:t,s=getComputedStyle(document.body).getPropertyValue(`--${r}font-secondary`).trim();i.initialize({startOnLoad:!1,securityLevel:`strict`,theme:`base`,fontFamily:s||`sans-serif`,htmlLabels:!1,flowchart:{htmlLabels:!1,wrappingWidth:260,padding:16},themeCSS:n(r),...a}),await i.run({nodes:o})}finally{o.filter(e=>!e.querySelector(`svg`)).forEach(e=>e.setAttribute(`data-failed`,``))}}var n;function r(){return(r=e((()=>{n=e=>`
  .node rect, .node polygon, .node circle, .node path {
    fill: var(--${e}bg-elevated) !important;
    stroke: var(--${e}accent) !important;
    stroke-width: 2px !important;
    filter: none !important;
    rx: 10px;
    ry: 10px;
  }
  .cluster rect {
    fill: transparent !important;
    stroke: var(--${e}border-strong) !important;
    stroke-width: 1.5px !important;
    stroke-dasharray: 6 6;
    filter: none !important;
    rx: 12px;
    ry: 12px;
  }
  text, tspan {
    fill: var(--${e}text-bright) !important;
  }
  .cluster-label text, .cluster-label tspan {
    fill: var(--${e}text-muted) !important;
  }
  .flowchart-link, .edgePath .path {
    stroke: var(--${e}accent) !important;
    stroke-width: 2px !important;
  }
  .marker, .arrowheadPath {
    stroke: var(--${e}accent) !important;
    fill: var(--${e}accent) !important;
  }
  .edgeLabel .background {
    fill: var(--${e}bg) !important;
    opacity: 1 !important;
  }
  .edgeLabel text, .edgeLabel tspan {
    fill: var(--${e}text-muted) !important;
    font-size: 14px;
  }
`})))()}export{r as n,t};