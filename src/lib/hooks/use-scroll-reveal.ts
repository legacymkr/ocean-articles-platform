"use client";

import { useEffect, useRef, useState } from "react";

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * Shared IntersectionObserver registry to reduce memory and CPU overhead.
 * Groups observers by their configuration options.
 */
class ObserverRegistry {
  private static observers: Map<
    string,
    {
      observer: IntersectionObserver;
      callbacks: Map<Element, (entry: IntersectionObserverEntry) => void>;
    }
  > = new Map();

  static getObserver(options: IntersectionObserverInit) {
    const key = JSON.stringify({
      threshold: options.threshold,
      rootMargin: options.rootMargin,
      root: null, // Always viewport for now
    });

    if (!this.observers.has(key)) {
      const callbacks = new Map<Element, (entry: IntersectionObserverEntry) => void>();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const callback = callbacks.get(entry.target);
          if (callback) {
            callback(entry);
          }
        });
      }, options);

      this.observers.set(key, { observer, callbacks });
    }

    return this.observers.get(key)!;
  }

  static subscribe(
    element: Element,
    options: IntersectionObserverInit,
    callback: (entry: IntersectionObserverEntry) => void,
  ) {
    const { observer, callbacks } = this.getObserver(options);
    callbacks.set(element, callback);
    observer.observe(element);

    return () => {
      observer.unobserve(element);
      callbacks.delete(element);
    };
  }
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;

  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check for reduced motion preference
    if (typeof window !== "undefined") {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        setIsVisible(true);
        return;
      }
    }

    // Use the shared observer registry
    const unsubscribe = ObserverRegistry.subscribe(element, { threshold, rootMargin }, (entry) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (triggerOnce) {
          unsubscribe();
        }
      } else if (!triggerOnce) {
        setIsVisible(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { elementRef, isVisible };
}
