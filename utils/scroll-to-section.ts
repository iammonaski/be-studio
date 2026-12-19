import { getLenis } from "@/components/SmoothScroll";

const HEADER_OFFSET = -80;
const SCROLL_DURATION = 1.4;
const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * Smoothly scrolls to a section by DOM id, or to the top of the page when omitted.
 * Uses Lenis when active and falls back to native smooth scrolling.
 */
export function scrollToSection(id?: string) {
  const lenis = getLenis();

  if (id) {
    const el = document.getElementById(id);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, {
        offset: HEADER_OFFSET,
        duration: SCROLL_DURATION,
        easing: easeOutExpo,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  if (lenis) {
    lenis.scrollTo(0, {
      duration: SCROLL_DURATION,
      easing: easeOutExpo,
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
