export const NAME = "kostad-brand";

export const PREFIX = "kd-";

export const ENTRIES = [{ entry: "main.scss", name: NAME }] as const;

export const TOKENS_ENTRY = "entries/tokens.scss";

export const STYLES = [
  { suffix: "", style: "expanded" },
  { suffix: ".min", style: "compressed" },
] as const;

export const SCRIPT_ENTRIES = [
  { entry: "index.ts", name: NAME },
  { entry: "code-copy.ts", name: `${NAME}-code-copy` },
  { entry: "diagrams.ts", name: `${NAME}-diagrams` },
  { entry: "lightbox.ts", name: `${NAME}-lightbox` },
  { entry: "reveal.ts", name: `${NAME}-reveal` },
] as const;

export const SCRIPT_VARIANTS = [
  { suffix: "", minify: false },
  { suffix: ".min", minify: true },
] as const;
