export interface CodeCopyLabels {
  copy: string;
  copied: string;
  failed: string;
}

export interface CodeCopyOptions {
  prefix?: string;
  selector?: string;
  labels?: Partial<CodeCopyLabels>;
}

type CodeCopyState = keyof CodeCopyLabels;

// * How long a button shows the result before it offers to copy again
const FEEDBACK_MS = 2000;

const ICONS: Record<CodeCopyState, string> = {
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  copied: "m5 12.5 4.5 4.5L19 7.5",
  failed: "M18 6 6 18M6 6l12 12",
};

export function codeCopy(
  root: ParentNode = document,
  { prefix = "kd-", selector = "pre", labels }: CodeCopyOptions = {},
): HTMLButtonElement[] {
  // ? The Clipboard API needs a secure context, on plain HTTP a button could only ever fail
  if (!("clipboard" in navigator)) {
    return [];
  }

  const text: CodeCopyLabels = {
    copy: "Copy code",
    copied: "Copied",
    failed: "Could not copy",
    ...labels,
  };

  // ? Only a block with its own code element is one, a diagram source or a drawn diagram has none
  const blocks = Array.from(root.querySelectorAll<HTMLElement>(selector)).flatMap(
    (block) => {
      const code = block.querySelector<HTMLElement>(":scope > code");

      return code && !block.classList.contains(`${prefix}code-copy`)
        ? [{ block, code }]
        : [];
    },
  );

  if (!blocks.length) {
    return [];
  }

  const status = document.createElement("span");

  status.className = `${prefix}visually-hidden`;
  status.setAttribute("role", "status");
  document.body.append(status);

  return blocks.map(({ block, code }) => {
    const button = document.createElement("button");
    let timer: number | undefined;

    const show = (state: CodeCopyState): void => {
      button.classList.toggle(`${prefix}code-copy__button--copied`, state === "copied");
      button.classList.toggle(`${prefix}code-copy__button--failed`, state === "failed");
      button.querySelector("path")?.setAttribute("d", ICONS[state]);
      status.textContent = state === "copy" ? "" : text[state];
      window.clearTimeout(timer);

      if (state !== "copy") {
        timer = window.setTimeout(() => show("copy"), FEEDBACK_MS);
      }
    };

    button.type = "button";
    button.className = `${prefix}code-copy__button`;
    button.setAttribute("aria-label", text.copy);
    button.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS.copy}"/></svg>`;

    button.addEventListener("click", () => {
      // ? A fenced block ends with a line break, and a pasted line break runs the command in a terminal
      navigator.clipboard.writeText(code.textContent.replace(/\n$/, "")).then(
        () => show("copied"),
        () => show("failed"),
      );
    });

    block.classList.add(`${prefix}code-copy`);
    block.append(button);

    return button;
  });
}
