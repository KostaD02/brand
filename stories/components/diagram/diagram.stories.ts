import type { Meta, StoryObj } from "@storybook/html-vite";

import { diagrams } from "../../../js/diagrams.ts";

interface DiagramArgs {
  direction: "LR" | "TB";
  minHeight: string;
}

const meta: Meta<DiagramArgs> = {
  title: "Components/Diagram",
  parameters: { layout: "padded" },
};

export default meta;

type Story = StoryObj<DiagramArgs>;

const source = (direction = "LR") => `flowchart ${direction}
    accTitle: How the layers of the stylesheet build on each other
    accDescr: Tokens feed the elements layer, elements feed the components, and a page adds utilities on top.
    T["Tokens"] --> E["Elements"]
    E --> C["Components"]

    subgraph page["Your page"]
        C -- "composed with" --> U["Utilities"]
    end`;

const figure = (direction?: string, style = "") =>
  `<figure class="kd-diagram"${style ? ` style="${style}"` : ""}><pre class="mermaid">${source(direction)}</pre></figure>`;

// ? The flag lives on html in a real page, scoping it here keeps the other demos out of the drawing state
const scripted = (inner: string) => `<div class="kd-js">${inner}</div>`;

const draw: Story["play"] = ({ canvasElement }) =>
  diagrams(() => import("mermaid"), canvasElement);

export const Example: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () => scripted(figure()),
  play: draw,
};

export const Source: Story = {
  tags: ["!dev"],
  render: () => figure(),
};

export const Failed: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () => scripted(figure()),
  play: ({ canvasElement }) =>
    diagrams(
      () => Promise.reject(new Error("The diagram library did not load")),
      canvasElement,
    ).catch(() => undefined),
};

export const Diagram: Story = {
  parameters: { docs: { story: { autoplay: true } } },
  args: {
    direction: "LR",
    minHeight: "12rem",
  },
  argTypes: {
    direction: { control: "inline-radio", options: ["LR", "TB"] },
    minHeight: { control: "text" },
  },
  render: ({ direction, minHeight }) =>
    scripted(figure(direction, `--kd-diagram-min-height: ${minHeight};`)),
  play: draw,
};
