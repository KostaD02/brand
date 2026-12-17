import type { Meta, StoryObj } from "@storybook/html-vite";

import { diagrams } from "../../../js/diagrams.ts";
import { lightbox } from "../../../js/lightbox.ts";

interface LightboxArgs {
  blur: string;
  buttonSize: string;
}

const meta: Meta<LightboxArgs> = {
  title: "Components/Lightbox",
  parameters: { layout: "padded" },
};

export default meta;

type Story = StoryObj<LightboxArgs>;

const article = (inner: string) =>
  `<article class="kd-prose kd-measure-xxs">${inner}</article>`;

const image = `<p><img src="./logo_500x500.png" alt="The brand logo on a navy background" width="500" height="500" style="max-height: 14rem;" /></p>`;

const diagram = `<figure class="kd-diagram"><pre class="mermaid">flowchart LR
    accTitle: From a click to the full screen view
    A["Click or Enter"] --> B["Full screen view"]
    B -- "Esc" --> A</pre></figure>`;

export const Example: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () => article(`<p>Click the picture, or focus it and press Enter.</p>${image}`),
  play: ({ canvasElement }) => {
    lightbox(canvasElement);
  },
};

export const WithDiagram: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () => `<div class="kd-js">${article(diagram)}</div>`,
  play: ({ canvasElement }) =>
    diagrams(() => import("mermaid"), canvasElement)
      .catch(() => undefined)
      .finally(() => lightbox(canvasElement)),
};

export const Targets: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () =>
    `<img data-enlarge src="./logo_500x500_circle.png" alt="The round brand logo" width="96" height="96" />`,
  play: ({ canvasElement }) => {
    lightbox(canvasElement, {
      selector: "[data-enlarge]",
      labels: { open: "Enlarge", close: "Back to the page" },
    });
  },
};

export const Lightbox: Story = {
  parameters: { docs: { story: { autoplay: true } } },
  args: {
    blur: "6px",
    buttonSize: "2.75rem",
  },
  argTypes: {
    blur: { control: "text" },
    buttonSize: { control: "text" },
  },
  render: () => article(image),
  play: ({ canvasElement, args }) => {
    const dialog = lightbox(canvasElement);

    dialog?.style.setProperty("--kd-lightbox-blur", args.blur);
    dialog?.style.setProperty("--kd-lightbox-button-size", args.buttonSize);
  },
};
