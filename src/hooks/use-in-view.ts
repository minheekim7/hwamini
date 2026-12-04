import { useEffect, useRef, useState } from "react";

/**
 * Reveals an element the first time it scrolls into view (or is scrolled past).
 * Returns a ref to attach and whether the element has been seen yet.
 */
export function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    let done = false;

    const stop = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll, true);
      if (frame) cancelAnimationFrame(frame);
    };
    const reveal = () => {
      if (done) return;
      done = true;
      stop();
      setInView(true);
    };
    const onScroll = () => {
      if (frame || done) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (node.getBoundingClientRect().top < window.innerHeight * 0.86) reveal();
      });
    };
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) reveal();
      },
      { threshold: 0, rootMargin: "0px 0px -14% 0px" },
    );
    observer.observe(node);
    window.addEventListener("scroll", onScroll, true);
    onScroll();
    return stop;
  }, []);

  return { ref, inView };
}
