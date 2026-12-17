export interface DiagramEngine {
  initialize(config: object): void;
  run(options: { nodes: ArrayLike<HTMLElement> }): Promise<void>;
}

export type DiagramLoader = () => Promise<DiagramEngine | { default: DiagramEngine }>;

export interface DiagramsOptions {
  prefix?: string;
  selector?: string;
  config?: Record<string, unknown>;
}

// * Colors come from the brand tokens, so a drawn diagram follows the theme switch without redrawing
const diagramCss = (prefix: string): string => `
  .node rect, .node polygon, .node circle, .node path {
    fill: var(--${prefix}bg-elevated) !important;
    stroke: var(--${prefix}accent) !important;
    stroke-width: 2px !important;
    filter: none !important;
    rx: 10px;
    ry: 10px;
  }
  .cluster rect {
    fill: transparent !important;
    stroke: var(--${prefix}border-strong) !important;
    stroke-width: 1.5px !important;
    stroke-dasharray: 6 6;
    filter: none !important;
    rx: 12px;
    ry: 12px;
  }
  text, tspan {
    fill: var(--${prefix}text-bright) !important;
  }
  .cluster-label text, .cluster-label tspan {
    fill: var(--${prefix}text-muted) !important;
  }
  .flowchart-link, .edgePath .path {
    stroke: var(--${prefix}accent) !important;
    stroke-width: 2px !important;
  }
  .marker, .arrowheadPath {
    stroke: var(--${prefix}accent) !important;
    fill: var(--${prefix}accent) !important;
  }
  .edgeLabel .background {
    fill: var(--${prefix}bg) !important;
    opacity: 1 !important;
  }
  .edgeLabel text, .edgeLabel tspan {
    fill: var(--${prefix}text-muted) !important;
    font-size: 14px;
  }
`;

export async function diagrams(
  load: DiagramLoader,
  root: ParentNode = document,
  { prefix = "kd-", selector = "pre.mermaid", config = {} }: DiagramsOptions = {},
): Promise<void> {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (block) => !block.hasAttribute("data-processed"),
  );

  if (!blocks.length) {
    return;
  }

  try {
    // ? Labels are measured once, with a fallback font they would be cut when the real font arrives
    await document.fonts.ready;

    const loaded = await load();
    const engine = "default" in loaded ? loaded.default : loaded;
    const font = getComputedStyle(document.body)
      .getPropertyValue(`--${prefix}font-secondary`)
      .trim();

    // ! Configure right after the load, Mermaid draws with its defaults on page load otherwise
    engine.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: font || "sans-serif",
      // ? SVG text is measured where it is drawn, HTML labels came out narrower than their text
      htmlLabels: false,
      flowchart: { htmlLabels: false, wrappingWidth: 260, padding: 16 },
      themeCSS: diagramCss(prefix),
      ...config,
    });
    await engine.run({ nodes: blocks });
  } finally {
    // ! A diagram that was not drawn shows its source, instead of the empty space kept for the drawing
    blocks
      .filter((block) => !block.querySelector("svg"))
      .forEach((block) => block.setAttribute("data-failed", ""));
  }
}
