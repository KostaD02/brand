import type { Meta, StoryObj } from "@storybook/html-vite";

import { codeCopy } from "../../../js/code-copy.ts";

interface CodeCopyArgs {
  size: string;
  offset: string;
}

const meta: Meta<CodeCopyArgs> = {
  title: "Components/Code copy",
  parameters: { layout: "padded" },
};

export default meta;

type Story = StoryObj<CodeCopyArgs>;

const article = (inner: string) =>
  `<article class="kd-prose kd-measure-xxs">${inner}</article>`;

const command = `<pre><code class="hljs language-bash">docker compose up -d
</code></pre>`;

const file = `<pre><code class="hljs language-yaml"><span class="hljs-attr">services:</span>
  <span class="hljs-attr">app:</span>
    <span class="hljs-attr">image:</span> <span class="hljs-string">nginx:alpine</span>
    <span class="hljs-attr">restart:</span> <span class="hljs-string">unless-stopped</span>
</code></pre>`;

export const Example: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () =>
    article(
      `<p>Hover a block, or reach it with Tab, and press the button.</p>${command}`,
    ),
  play: ({ canvasElement }) => {
    codeCopy(canvasElement);
  },
};

export const Blocks: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () =>
    article(
      `${file}<figure class="kd-diagram"><pre class="mermaid">flowchart LR
    A["A diagram source"] --> B["No button"]</pre></figure>`,
    ),
  play: ({ canvasElement }) => {
    codeCopy(canvasElement);
  },
};

export const Targets: Story = {
  tags: ["!dev"],
  parameters: { docs: { story: { autoplay: true } } },
  render: () =>
    article(
      `${command.replace("<pre>", "<pre data-copy>")}<pre><code>left alone</code></pre>`,
    ),
  play: ({ canvasElement }) => {
    codeCopy(canvasElement, {
      selector: "[data-copy]",
      labels: { copy: "Copy the command", copied: "Command copied" },
    });
  },
};

export const CodeCopy: Story = {
  parameters: { docs: { story: { autoplay: true } } },
  args: {
    size: "2rem",
    offset: "0.5rem",
  },
  argTypes: {
    size: { control: "text" },
    offset: { control: "text" },
  },
  render: () => article(`${command}${file}`),
  play: ({ canvasElement, args }) => {
    codeCopy(canvasElement);

    canvasElement.querySelectorAll<HTMLElement>(".kd-code-copy").forEach((block) => {
      block.style.setProperty("--kd-code-copy-size", args.size);
      block.style.setProperty("--kd-code-copy-offset", args.offset);
    });
  },
};
