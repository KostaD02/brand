export interface LightboxLabels {
  open: string;
  close: string;
  zoomIn: string;
  zoomOut: string;
  image: string;
  diagram: string;
}

export interface LightboxOptions {
  prefix?: string;
  selector?: string;
  labels?: Partial<LightboxLabels>;
}

// * 1 is the picture fitted to the screen, the steps only ever go bigger than that
const ZOOM_STEPS = [1, 1.5, 2, 3, 4];

export function lightbox(
  root: ParentNode = document,
  {
    prefix = "kd-",
    selector = `.${prefix}prose > p > img, .${prefix}diagram`,
    labels,
  }: LightboxOptions = {},
): HTMLDialogElement | undefined {
  const text: LightboxLabels = {
    open: "Open full screen",
    close: "Close full screen view",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    image: "image",
    diagram: "diagram",
    ...labels,
  };

  // ? A diagram that failed to draw is text, there is nothing to enlarge
  const targets = Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (target) =>
      !target.classList.contains(`${prefix}zoomable`) && pictureOf(target) !== null,
  );

  if (!targets.length) {
    return;
  }

  const button = (label: string, path: string): HTMLButtonElement => {
    const element = document.createElement("button");

    element.type = "button";
    element.className = `${prefix}lightbox__button`;
    element.setAttribute("aria-label", label);
    element.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;

    return element;
  };

  const dialog = document.createElement("dialog");
  const toolbar = document.createElement("div");
  const content = document.createElement("div");
  const level = document.createElement("output");
  const zoomOut = button(text.zoomOut, "M5 12h14");
  const zoomIn = button(text.zoomIn, "M12 5v14M5 12h14");
  const close = button(text.close, "M18 6 6 18M6 6l12 12");

  dialog.className = `${prefix}lightbox`;
  toolbar.className = `${prefix}lightbox__toolbar`;
  content.className = `${prefix}lightbox__content`;
  content.tabIndex = -1;
  level.className = `${prefix}lightbox__level`;
  level.setAttribute("aria-live", "polite");
  toolbar.append(zoomOut, level, zoomIn, close);
  dialog.append(toolbar, content);
  document.body.append(dialog);

  let trigger: HTMLElement | null = null;
  let picture: HTMLImageElement | SVGSVGElement | null = null;
  let natural = { width: 1, height: 1 };
  let step = 0;
  let drag: { x: number; y: number; left: number; top: number } | null = null;

  close.addEventListener("click", () => dialog.close());
  zoomIn.addEventListener("click", () => zoomTo(step + 1));
  zoomOut.addEventListener("click", () => zoomTo(step - 1));

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomTo(step + 1);
    } else if (event.key === "-") {
      event.preventDefault();
      zoomTo(step - 1);
    } else if (event.key === "0") {
      event.preventDefault();
      zoomTo(0);
    }
  });

  // * Touch screens already pan an overflowing box, a mouse needs to drag it
  content.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || step === 0 || event.button !== 0) {
      return;
    }

    drag = {
      x: event.clientX,
      y: event.clientY,
      left: content.scrollLeft,
      top: content.scrollTop,
    };
    content.setPointerCapture(event.pointerId);
    content.classList.add(`${prefix}lightbox__content--dragging`);
  });
  content.addEventListener("pointermove", (event) => {
    if (!drag) {
      return;
    }

    content.scrollLeft = drag.left - (event.clientX - drag.x);
    content.scrollTop = drag.top - (event.clientY - drag.y);
  });

  const endDrag = (): void => {
    drag = null;
    content.classList.remove(`${prefix}lightbox__content--dragging`);
  };

  content.addEventListener("pointerup", endDrag);
  content.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => {
    if (dialog.open) {
      applySize(false);
    }
  });

  dialog.addEventListener("close", () => {
    content.replaceChildren();
    picture = null;
    trigger?.focus();
  });

  targets.forEach((target) => {
    target.classList.add(`${prefix}zoomable`);
    target.tabIndex = 0;
    target.setAttribute("role", "button");
    target.setAttribute("aria-label", `${text.open}: ${describe(target)}`);
    target.addEventListener("click", () => open(target));
    target.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(target);
      }
    });
  });

  return dialog;

  function pictureOf(target: HTMLElement): HTMLImageElement | SVGSVGElement | null {
    return target instanceof HTMLImageElement ? target : target.querySelector("svg");
  }

  function open(target: HTMLElement): void {
    const source = pictureOf(target);

    if (!source) {
      return;
    }

    const copy = source.cloneNode(true) as typeof source;

    for (const name of ["style", "class", "tabindex", "role", "aria-label"]) {
      copy.removeAttribute(name);
    }

    if (source instanceof HTMLImageElement) {
      natural = { width: source.naturalWidth, height: source.naturalHeight };
    } else {
      const box = source.viewBox.baseVal;

      natural = { width: box.width, height: box.height };
      copy.removeAttribute("width");
      copy.removeAttribute("height");
    }

    trigger = target;
    picture = copy;
    step = 0;
    content.replaceChildren(copy);
    dialog.setAttribute("aria-label", describe(target));
    dialog.showModal();
    applySize(false);
  }

  function zoomTo(next: number): void {
    const clamped = Math.min(Math.max(next, 0), ZOOM_STEPS.length - 1);

    if (!picture || clamped === step) {
      return;
    }

    step = clamped;
    applySize(true);
  }

  // * Sizes are set in pixels, so the content box can scroll when the picture outgrows the screen
  function applySize(keepCenter: boolean): void {
    if (!picture) {
      return;
    }

    const zoom = ZOOM_STEPS[step] ?? 1;
    const centerX =
      (content.scrollLeft + content.clientWidth / 2) / Math.max(content.scrollWidth, 1);
    const centerY =
      (content.scrollTop + content.clientHeight / 2) / Math.max(content.scrollHeight, 1);
    const fit = Math.min(
      content.clientWidth / natural.width,
      content.clientHeight / natural.height,
    );

    picture.style.width = `${Math.round(natural.width * fit * zoom)}px`;
    picture.style.height = `${Math.round(natural.height * fit * zoom)}px`;

    if (keepCenter) {
      content.scrollLeft = centerX * content.scrollWidth - content.clientWidth / 2;
      content.scrollTop = centerY * content.scrollHeight - content.clientHeight / 2;
    }

    content.classList.toggle(`${prefix}lightbox__content--zoomed`, step > 0);
    level.textContent = `${Math.round(zoom * 100)}%`;
    disable(zoomOut, step === 0, zoomIn);
    disable(zoomIn, step === ZOOM_STEPS.length - 1, zoomOut);
  }

  // ? A focused button that turns disabled drops focus to the page, and the zoom keys stop reaching the dialog
  function disable(
    control: HTMLButtonElement,
    disabled: boolean,
    fallback: HTMLButtonElement,
  ): void {
    if (disabled && document.activeElement === control) {
      fallback.disabled = false;
      fallback.focus();
    }

    control.disabled = disabled;
  }

  function describe(target: HTMLElement): string {
    if (target instanceof HTMLImageElement) {
      return target.alt || text.image;
    }

    return target.querySelector("svg title")?.textContent || text.diagram;
  }
}
