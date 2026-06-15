'use client';

import { RefObject, useEffect, useState } from 'react';

export function useInView<T extends Element>(
  ref: RefObject<T>,
  options: IntersectionObserverInit = { threshold: 0.1 },
  once = true
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      });
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, once, options.root, options.rootMargin, options.threshold]);

  return inView;
}
