"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale-up" | "fade";
  delay?: number;
  duration?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 720,
  className = "",
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const currentElem = elementRef.current;
    if (!currentElem) return;

    // Immediately reveal elements already within/above the initial viewport
    const rect = currentElem.getBoundingClientRect();
    if (rect.top < window.innerHeight + 24 && rect.bottom >= 0) {
      const rafId = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "32px 0px 32px 0px",
      }
    );

    observer.observe(currentElem);

    return () => {
      observer.unobserve(currentElem);
      observer.disconnect();
    };
  }, []);

  const getAnimationStyles = () => {
    if (!isVisible) {
      switch (animation) {
        case "fade-up":
          return "opacity-0 translate-y-4";
        case "fade-down":
          return "opacity-0 -translate-y-4";
        case "fade-left":
          return "opacity-0 -translate-x-5";
        case "fade-right":
          return "opacity-0 translate-x-5";
        case "scale-up":
          return "opacity-0 scale-[0.97]";
        case "fade":
        default:
          return "opacity-0";
      }
    }
    return "opacity-100 translate-y-0 translate-x-0 scale-100";
  };

  return (
    <div
      ref={elementRef}
      style={{
        transitionProperty: "opacity, transform",
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`${!isVisible ? "will-change-[opacity,transform]" : ""} ${getAnimationStyles()} ${className}`}
    >
      {children}
    </div>
  );
}
