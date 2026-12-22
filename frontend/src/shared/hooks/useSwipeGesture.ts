import { useRef, TouchEvent, WheelEvent } from 'react';

interface SwipeHandlersOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  thresholdPx?: number;
  enabled?: boolean;
}

function isInsideActualHorizontalScroll(target: HTMLElement | null): boolean {
  if (!target) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  let el: HTMLElement | null = target;
  while (el) {
    if (
      (el.classList.contains('overflow-x-auto') || el.tagName === 'TABLE') &&
      el.scrollWidth > el.clientWidth + 4
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Unified swipe gesture hook supporting BOTH:
 *  - Touchscreen finger swipes (onTouchStart / onTouchEnd)
 *  - Mac trackpad two-finger horizontal swipes (onWheel deltaX)
 */
export function useSwipeGesture({
  onSwipeLeft,
  onSwipeRight,
  thresholdPx = 45,
  enabled = true,
}: SwipeHandlersOptions) {
  const startRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);
  const lastWheelTriggerRef = useRef<number>(0);

  const onTouchStart = (e: TouchEvent) => {
    if (!enabled || e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    startRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ignore: isInsideActualHorizontalScroll(target),
    };
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (!enabled || !startRef.current || startRef.current.ignore) {
      startRef.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - startRef.current.x;
    const dy = touch.clientY - startRef.current.y;
    startRef.current = null;

    if (Math.abs(dx) < thresholdPx) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.2) return;

    if (dx > 0) {
      onSwipeRight?.();
    } else {
      onSwipeLeft?.();
    }
  };

  const onWheel = (e: WheelEvent) => {
    if (!enabled) return;
    if (isInsideActualHorizontalScroll(e.target as HTMLElement | null)) return;

    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX < 38 || absX < absY * 1.6) return;

    const now = Date.now();
    if (now - lastWheelTriggerRef.current < 650) return;
    lastWheelTriggerRef.current = now;

    // On macOS trackpad (natural scrolling): deltaX < 0 = swipe right (Back), deltaX > 0 = swipe left (Next)
    if (e.deltaX < 0) {
      onSwipeRight?.();
    } else {
      onSwipeLeft?.();
    }
  };

  return { onTouchStart, onTouchEnd, onWheel };
}
