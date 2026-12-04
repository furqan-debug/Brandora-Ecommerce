"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealVariant =
  | "rise"
  | "blur-up"
  | "clip-up"
  | "clip-left"
  | "clip-right"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "flip-up"
  | "fan-left"
  | "fan-right"
  | "pop"
  | "line-grow";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  durationMs?: number;
  immediate?: boolean;
  variant?: RevealVariant;
  threshold?: number;
  rootMargin?: string;
}

const variantClasses: Record<
  RevealVariant,
  { hidden: string; visible: string; timing?: string }
> = {
  rise: {
    hidden: "opacity-0 translate-y-10 scale-[0.96]",
    visible: "opacity-100 translate-y-0 scale-100",
  },
  "blur-up": {
    hidden: "opacity-0 translate-y-8 blur-[8px]",
    visible: "opacity-100 translate-y-0 blur-0",
  },
  "clip-up": {
    hidden: "opacity-0 translate-y-6 [clip-path:inset(0_0_100%_0)]",
    visible: "opacity-100 translate-y-0 [clip-path:inset(-16px_-16px_-16px_-16px)]",
  },
  "clip-left": {
    hidden: "opacity-0 -translate-x-8 [clip-path:inset(0_100%_0_0)]",
    visible: "opacity-100 translate-x-0 [clip-path:inset(-16px_-16px_-16px_-16px)]",
  },
  "clip-right": {
    hidden: "opacity-0 translate-x-8 [clip-path:inset(0_0_0_100%)]",
    visible: "opacity-100 translate-x-0 [clip-path:inset(-16px_-16px_-16px_-16px)]",
  },
  "slide-left": {
    hidden: "opacity-0 -translate-x-14 scale-[0.97]",
    visible: "opacity-100 translate-x-0 scale-100",
  },
  "slide-right": {
    hidden: "opacity-0 translate-x-14 scale-[0.97]",
    visible: "opacity-100 translate-x-0 scale-100",
  },
  "zoom-in": {
    hidden: "opacity-0 scale-[0.88]",
    visible: "opacity-100 scale-100",
    timing: "ease-[cubic-bezier(0.16,1,0.3,1)]",
  },
  "flip-up": {
    hidden:
      "opacity-0 [transform:perspective(1000px)_rotateX(16deg)_translateY(32px)_scale(0.95)]",
    visible:
      "opacity-100 [transform:perspective(1000px)_rotateX(0deg)_translateY(0)_scale(1)]",
  },
  "fan-left": {
    hidden: "opacity-0 translate-y-10 -rotate-3 scale-[0.94]",
    visible: "opacity-100 translate-y-0 rotate-0 scale-100",
    timing: "ease-[cubic-bezier(0.34,1.35,0.64,1)]",
  },
  "fan-right": {
    hidden: "opacity-0 translate-y-10 rotate-3 scale-[0.94]",
    visible: "opacity-100 translate-y-0 rotate-0 scale-100",
    timing: "ease-[cubic-bezier(0.34,1.35,0.64,1)]",
  },
  pop: {
    hidden: "opacity-0 translate-y-8 scale-[0.90]",
    visible: "opacity-100 translate-y-0 scale-100",
    timing: "ease-[cubic-bezier(0.34,1.4,0.64,1)]",
  },
  "line-grow": {
    hidden: "opacity-0 origin-left scale-x-0",
    visible: "opacity-100 origin-left scale-x-100",
  },
};

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  durationMs = 760,
  immediate = false,
  variant = "rise",
  threshold = 0.06,
  rootMargin = "0px 0px -64px 0px",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;

    const el = ref.current;
    if (!el) return;

    let raf1 = 0;
    let raf2 = 0;
    const revealAfterPaint = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    };

    if (!("IntersectionObserver" in window)) {
      revealAfterPaint();
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    // Reveal items already scrolled past or already in the initial viewport after first paint
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      revealAfterPaint();
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            revealAfterPaint();
            observer.unobserve(el);
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      observer.disconnect();
    };
  }, [immediate, threshold, rootMargin]);

  const preset = variantClasses[variant];
  const easing = preset.timing ?? "ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionDuration: `${durationMs}ms`,
      }}
      className={`transition-[opacity,transform,translate,scale,rotate,filter,clip-path] ${easing} will-change-[opacity,transform,translate,scale] ${
        visible ? preset.visible : preset.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
