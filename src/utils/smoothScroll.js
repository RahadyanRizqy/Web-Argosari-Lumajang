let activeFrameId = null;

/**
 * Smoothly animates window scroll to a target Y coordinate using requestAnimationFrame.
 * Works consistently across desktop and mobile even when OS-level smooth scrolling is disabled.
 */
export function smoothScrollTo(targetY = 0, durationMs) {
  if (typeof window === "undefined") return;

  if (activeFrameId !== null) {
    cancelAnimationFrame(activeFrameId);
    activeFrameId = null;
  }

  const startY = window.scrollY || window.pageYOffset || 0;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  const duration =
    durationMs ?? Math.min(1100, Math.max(520, Math.abs(distance) * 0.35));

  const html = document.documentElement;
  const previousScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  let startTime = null;

  const cleanup = () => {
    if (activeFrameId !== null) {
      cancelAnimationFrame(activeFrameId);
      activeFrameId = null;
    }
    html.style.scrollBehavior = previousScrollBehavior;
    window.removeEventListener("wheel", cancelOnUserInput);
    window.removeEventListener("touchstart", cancelOnUserInput);
    window.removeEventListener("keydown", cancelOnUserInput);
  };

  const cancelOnUserInput = () => {
    cleanup();
  };

  window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });
  window.addEventListener("keydown", cancelOnUserInput, { passive: true, once: true });

  const step = (timestamp) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, Math.round(startY + distance * eased));

    if (progress < 1) {
      activeFrameId = requestAnimationFrame(step);
    } else {
      cleanup();
    }
  };

  activeFrameId = requestAnimationFrame(step);
}
