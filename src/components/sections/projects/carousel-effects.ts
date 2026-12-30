import type { Effect } from "@/lib/motion";

/**
 * Browsers with scroll timelines run the carousel from `projects.css`. For the
 * others, this writes the scroll position to `--progress`, which moves the same
 * keyframes.
 */
export const driveCarousel: Effect = (root) => {
  let frame = 0;
  let last = "";

  const update = () => {
    frame = 0;
    const { top, height } = root.getBoundingClientRect();
    const ratio = -top / Math.max(1, height - window.innerHeight);
    // Off screen the clamped value stops changing, so nothing is restyled.
    const progress = Math.min(1, Math.max(-1, ratio)).toFixed(4);
    if (progress === last) return;
    last = progress;
    root.style.setProperty("--progress", progress);
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  root.dataset.scrubbed = "";
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    delete root.dataset.scrubbed;
    root.style.removeProperty("--progress");
  };
};

/**
 * Marks the card under the mouse with `data-hovered`, also while the cards slide
 * beneath a still mouse. `:hover` would only change after scrolling stops.
 */
export const trackHover: Effect = (root) => {
  let frame = 0;
  let mouse: { x: number; y: number } | undefined;
  let hovered: HTMLElement | null = null;

  const update = () => {
    frame = 0;
    const target = mouse && document.elementFromPoint(mouse.x, mouse.y);
    const card = target?.closest<HTMLElement>("article") ?? null;
    const next = card && root.contains(card) ? card : null;
    if (next === hovered) return;
    delete hovered?.dataset.hovered;
    if (next) next.dataset.hovered = "";
    hovered = next;
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  const onMove = (event: PointerEvent) => {
    // A touch on a hybrid laptop must not leave a card marked.
    mouse =
      event.pointerType === "mouse"
        ? { x: event.clientX, y: event.clientY }
        : undefined;
    schedule();
  };
  const onLeave = () => {
    mouse = undefined;
    schedule();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", schedule);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    delete hovered?.dataset.hovered;
  };
};

/**
 * The browser cannot scroll sideways to a focused card, because scrolling moves
 * the track. This scrolls the page to where that card is on screen.
 */
export const followFocus: Effect = (root) => {
  const runway = root.querySelector<HTMLElement>('[data-projects="runway"]');
  const track = root.querySelector<HTMLElement>('[data-projects="track"]');
  if (!runway || !track) return () => {};

  let frame = 0;

  const reveal = (card: Element) => {
    // The plain grid needs no help: the browser scrolls to the card by itself.
    if (getComputedStyle(track).display !== "flex") return;

    const edge = track.offsetLeft;
    const trackLeft = track.getBoundingClientRect().left;
    const { left, right } = card.getBoundingClientRect();
    const shift = edge - trackLeft;
    // Track positions where the whole card fits between the side margins.
    const latest = left - trackLeft;
    const earliest = right - trackLeft - (root.clientWidth - 2 * edge);
    const target = Math.max(0, Math.min(latest, Math.max(earliest, shift)));

    const { top, bottom } = runway.getBoundingClientRect();
    const isPinned = top <= 1 && bottom >= window.innerHeight - 1;
    if (isPinned && Math.abs(target - shift) < 1) return;

    const pace = Number(getComputedStyle(runway).getPropertyValue("--pace"));
    window.scrollTo({
      top: window.scrollY + top + target * pace,
      behavior: "instant",
    });
  };
  const onFocus = ({ target }: FocusEvent) => {
    const element = target as Element;
    const card = element.closest('[data-projects="card"]');
    // Clicks also move focus, but the card is already on screen then.
    if (!card || !element.matches(":focus-visible")) return;
    cancelAnimationFrame(frame);
    // Runs after the browser's own scroll to the focused element.
    frame = requestAnimationFrame(() => reveal(card));
  };

  root.addEventListener("focusin", onFocus);

  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener("focusin", onFocus);
  };
};
