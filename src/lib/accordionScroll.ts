/**
 * Keeps a tapped mobile accordion row cleanly positioned below the sticky header
 * even when a taller panel directly above it is collapsing at the same time.
 */
export function scrollToAccordionItem(
  clickedEl: HTMLElement | null,
  prevOpenIndex: number | null,
  nextIndex: number,
  getItemContentEl: (index: number) => HTMLElement | null,
  gapPx = 12
) {
  if (!clickedEl) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 72;

  // If the previously open item sits ABOVE the newly tapped item,
  // subtract its current height because it will collapse and shift layout upward.
  let collapseDelta = 0;
  if (prevOpenIndex !== null && prevOpenIndex < nextIndex) {
    const prevContent = getItemContentEl(prevOpenIndex);
    if (prevContent) {
      collapseDelta = prevContent.getBoundingClientRect().height;
    }
  }

  const clickedTop = clickedEl.getBoundingClientRect().top;
  const targetY = Math.max(
    0,
    window.scrollY + clickedTop - collapseDelta - headerHeight - gapPx
  );

  window.scrollTo({ top: targetY, behavior: "smooth" });
}
