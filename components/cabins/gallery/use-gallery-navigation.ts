"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

export function useGalleryNavigation(photoCount: number, enabled: boolean) {
  const trackRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // The server cannot know the viewport. ResizeObserver enables keyboard
  // navigation after hydration only when this track can actually scroll.
  const [canNavigate, setCanNavigate] = useState(false);

  const syncActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    // Mobile slides occupy the full track width, with no gap. Clamping also
    // handles Safari's elastic overscroll. Desktop has no horizontal overflow.
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.max(0, Math.min(photoCount - 1, index)));
  }, [photoCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !enabled) return;
    // Keep aligned with the galleries' lg layout (Tailwind's default 64rem).
    const desktop = window.matchMedia("(min-width: 64rem)");

    function syncLayout() {
      if (!track) return;
      setCanNavigate(!desktop.matches && track.scrollWidth > track.clientWidth);
      syncActiveSlide();
    }

    // The initial observation also measures the track without changing the
    // server/first-client render. Listen to the breakpoint even if width is capped.
    const observer = new ResizeObserver(syncLayout);
    observer.observe(track);
    desktop.addEventListener("change", syncLayout);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", syncLayout);
    };
  }, [syncActiveSlide, enabled]);

  function onKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    const track = trackRef.current;
    if (!track || !enabled || !canNavigate || track.scrollWidth <= track.clientWidth) return;
    let target: number;
    switch (event.key) {
      case "ArrowRight": target = activeIndex + 1; break;
      case "ArrowLeft": target = activeIndex - 1; break;
      case "Home": target = 0; break;
      case "End": target = photoCount - 1; break;
      default: return;
    }
    event.preventDefault();
    track.scrollTo({
      left: Math.max(0, Math.min(photoCount - 1, target)) * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return { trackRef, activeIndex, canNavigate: enabled && canNavigate, syncActiveSlide, onKeyDown };
}
