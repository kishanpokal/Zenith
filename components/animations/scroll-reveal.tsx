"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

const CUBIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  yOffset = 18,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{
        duration,
        delay,
        ease: CUBIC_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitTextRevealProps {
  lines?: string[];
  text?: string;
  className?: string;
  lineClassName?: string;
  lineClassNames?: string[];
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function SplitTextReveal({
  lines,
  text,
  className = "",
  lineClassName = "",
  lineClassNames,
  delay = 0.08,
  stagger = 0.07,
  immediate = false,
  as: Component = "div",
}: SplitTextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  const shouldReduceMotion = useReducedMotion();

  const lineArray = lines || (text ? text.split("\n") : []);
  const shouldShow = immediate || isInView;

  return (
    <Component ref={ref as any} className={className}>
      {lineArray.map((line, index) => {
        const perLineClass =
          lineClassNames && lineClassNames[index] ? lineClassNames[index] : lineClassName;

        if (shouldReduceMotion) {
          return (
            <span key={index} className={`block ${perLineClass}`}>
              {line}
            </span>
          );
        }

        return (
          <span
            key={index}
            className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"
          >
            <motion.span
              className={`block ${perLineClass}`}
              initial={{ y: "105%", opacity: 0 }}
              animate={shouldShow ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{
                duration: 0.75,
                delay: delay + index * stagger,
                ease: CUBIC_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: CUBIC_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
