/**
 * Creates an IntersectionObserver that triggers a callback when elements enter the viewport.
 * Uses lower thresholds for better mobile compatibility.
 */
export function createScrollObserver(
  element: Element,
  onEnter: () => void,
  options?: {
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
  }
): IntersectionObserver {
  const { threshold = 0.05, rootMargin = "0px 0px -5% 0px", once = true } = options ?? {};

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          onEnter();
          if (once) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    { threshold, rootMargin }
  );

  observer.observe(element);

  // Safety fallback: if the element is already in the viewport when we start observing,
  // the observer should fire. But as extra safety for mobile, check immediately.
  const rect = element.getBoundingClientRect();
  const isAlreadyVisible =
    rect.top < window.innerHeight && rect.bottom > 0;
  if (isAlreadyVisible) {
    // Defer to next frame to avoid calling onEnter during render
    requestAnimationFrame(() => {
      onEnter();
      if (once) {
        observer.unobserve(element);
      }
    });
  }

  return observer;
}

/**
 * Tracks which section is currently in the viewport for navigation active state.
 * Uses lower thresholds for mobile compatibility.
 */
export function createSectionTracker(
  sectionIds: string[],
  onActiveChange: (activeId: string) => void
): IntersectionObserver {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
          onActiveChange(entry.target.id);
        }
      });
    },
    { threshold: [0.1, 0.3, 0.5], rootMargin: "-5% 0px -5% 0px" }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return observer;
}
