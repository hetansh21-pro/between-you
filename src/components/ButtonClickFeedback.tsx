"use client";

import { useEffect } from "react";

/**
 * Adds a smooth expanding click-ripple animation to every button and button-styled link.
 */
export function ButtonClickFeedback() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const btn = target.closest(
        'button, a[class*="px-"]'
      ) as HTMLElement | null;
      if (!btn || (btn as HTMLButtonElement).disabled) return;

      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
      const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
      const size = Math.max(rect.width, rect.height) * 1.1;

      const computedPos = window.getComputedStyle(btn).position;
      const prevPos = btn.style.position;
      const prevOverflow = btn.style.overflow;

      if (computedPos === "static") {
        btn.style.position = "relative";
      }
      btn.style.overflow = "hidden";

      const ripple = document.createElement("span");
      ripple.setAttribute("aria-hidden", "true");
      ripple.className = "btn-click-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Use soft navy ripple on light buttons, crisp white ripple on navy/green buttons
      const bg = window.getComputedStyle(btn).backgroundColor;
      const isWhiteOrLight =
        bg === "rgba(0, 0, 0, 0)" ||
        bg === "transparent" ||
        bg.includes("255, 255, 255") ||
        bg.includes("245, 247, 252") ||
        bg.includes("240, 250, 242");
      ripple.style.backgroundColor = isWhiteOrLight
        ? "rgba(37, 72, 184, 0.14)"
        : "rgba(255, 255, 255, 0.30)";

      btn.appendChild(ripple);

      window.setTimeout(() => {
        ripple.remove();
        if (!btn.querySelector(".btn-click-ripple")) {
          if (computedPos === "static") btn.style.position = prevPos;
          btn.style.overflow = prevOverflow;
        }
      }, 560);
    };

    document.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return null;
}
