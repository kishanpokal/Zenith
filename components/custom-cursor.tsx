"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useSpring, useMotionValue } from "framer-motion";

type DotMode = "default" | "interactive" | "native";

/**
 * Minimal champagne-gold dot cursor for fine-pointer devices.
 * Native OS cursors are suppressed globally via `html.has-custom-cursor` in globals.css,
 * and this dot yields cleanly on text inputs, selects, and embedded iframes so both
 * cursors never appear side by side.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin") ?? false;
  const [enabled, setEnabled] = useState(false);
  const [dotMode, setDotMode] = useState<DotMode>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isVisibleRef = useRef(false);
  const lastCoordsRef = useRef({ x: -100, y: -100 });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 920, damping: 42, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 920, damping: 42, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isAdminRoute) {
      document.documentElement.classList.remove("has-custom-cursor");
      setEnabled(false);
      setIsVisible(false);
      return;
    }

    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapability = () => {
      const canUse = finePointerMq.matches && !reducedMotionMq.matches;
      setEnabled(canUse);
      if (canUse) {
        document.documentElement.classList.add("has-custom-cursor");
      } else {
        document.documentElement.classList.remove("has-custom-cursor");
        isVisibleRef.current = false;
        setIsVisible(false);
      }
    };

    syncCapability();
    finePointerMq.addEventListener("change", syncCapability);
    reducedMotionMq.addEventListener("change", syncCapability);

    const evaluateTarget = (target: HTMLElement | null) => {
      if (!target) {
        setDotMode("default");
        return;
      }

      if (
        target.closest(
          "input:not([type='range']):not([type='checkbox']):not([type='radio']), textarea, select, iframe"
        )
      ) {
        setDotMode("native");
        return;
      }

      if (
        target.closest(
          "button, a, [role='button'], [data-cursor], input[type='checkbox'], input[type='radio'], input[type='range'], label[for]"
        )
      ) {
        setDotMode("interactive");
        return;
      }

      setDotMode("default");
    };

    const revealAt = (x: number, y: number, target: HTMLElement | null) => {
      if (!finePointerMq.matches || reducedMotionMq.matches) return;
      lastCoordsRef.current = { x, y };
      mouseX.set(x);
      mouseY.set(y);
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
      evaluateTarget(target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      revealAt(e.clientX, e.clientY, e.target as HTMLElement | null);
    };

    const handleMouseDown = () => {
      setIsPressed(true);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleScroll = () => {
      const { x, y } = lastCoordsRef.current;
      if (x < 0 || y < 0) return;
      evaluateTarget(document.elementFromPoint(x, y) as HTMLElement | null);
    };

    const handleTouchStart = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      setIsPressed(false);
      setDotMode("default");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("blur", handleMouseLeave);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointerMq.removeEventListener("change", syncCapability);
      reducedMotionMq.removeEventListener("change", syncCapability);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("blur", handleMouseLeave);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, isAdminRoute]);

  if (isAdminRoute || !enabled || !isVisible) return null;

  const isNative = dotMode === "native";
  const isInteractive = dotMode === "interactive";
  const baseSize = isInteractive ? 12 : 8;
  const scale = isNative ? 0.35 : isPressed ? 0.8 : 1;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 select-none"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.span
        animate={{
          width: baseSize,
          height: baseSize,
          opacity: isNative ? 0 : 1,
          scale,
          backgroundColor: isInteractive ? "#63F5C2" : "#00E5A0",
        }}
        transition={{
          type: "spring",
          stiffness: 520,
          damping: 32,
        }}
        className="block rounded-full shadow-[0_0_10px_rgba(0, 229, 160,0.28)]"
      />
    </motion.div>
  );
}
