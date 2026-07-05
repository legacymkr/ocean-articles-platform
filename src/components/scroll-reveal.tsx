"use client";

import React, { memo } from "react";
import { useScrollReveal } from "@/lib/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Component that reveals its content as it scrolls into view.
 * Memoized to prevent redundant re-renders when used in large lists.
 */
export const ScrollReveal = memo(function ScrollReveal({
  children,
  delay = 0,
  className = ""
}: ScrollRevealProps) {
  const { elementRef, isVisible } = useScrollReveal();

  return (
    <div
      ref={elementRef}
      className={cn(
        "transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
});
