"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Detect touch device to hide cursor
    if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
      setIsTouch(true);
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let raf: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      // Inner dot follows instantly
      if (innerRef.current) {
        innerRef.current.style.setProperty("--x", `${mouseX}px`);
        innerRef.current.style.setProperty("--y", `${mouseY}px`);
      }
    };

    const animate = () => {
      // Lerp for the outer ring (~15% catch up per frame)
      outerX += (mouseX - outerX) * 0.15;
      outerY += (mouseY - outerY) * 0.15;

      if (outerRef.current) {
        outerRef.current.style.setProperty("--x", `${outerX}px`);
        outerRef.current.style.setProperty("--y", `${outerY}px`);
      }

      raf = requestAnimationFrame(animate);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.getAttribute("role") === "button" ||
        target.tagName.toLowerCase() === "input" ||
        target.tagName.toLowerCase() === "label" ||
        target.closest('a, button, [role="button"], input, label, .cursor-pointer, [data-cursor-hover]')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsActive(true);
    const handleMouseUp = () => setIsActive(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.body.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.body.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={outerRef}
        className={`custom-cursor-outer ${isHovering ? "hover" : ""} ${isActive ? "active" : ""} ${!isVisible ? "hidden" : ""}`}
      >
        <div className="custom-cursor-outer-core" />
      </div>
      <div
        ref={innerRef}
        className={`custom-cursor-inner ${isHovering ? "hover" : ""} ${isActive ? "active" : ""} ${!isVisible ? "hidden" : ""}`}
      >
        <div className="custom-cursor-inner-core" />
      </div>
    </>
  );
}
