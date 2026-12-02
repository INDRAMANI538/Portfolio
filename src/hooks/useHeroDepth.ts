import { useEffect, useRef } from 'react';

/** One time-based smoothing response shared by the light field and the portrait. */
export function useHeroDepth() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const scene = ref.current;
    if (!scene || !('IntersectionObserver' in window)) return;
    const input = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let visible = false;
    let frame = 0;
    let previous = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function render(now: number) {
      const dt = previous ? Math.min(now - previous, 64) : 16;
      previous = now;
      const weight = 1 - Math.exp(-dt / 95);
      x += (targetX - x) * weight;
      y += (targetY - y) * weight;
      const settled = Math.abs(x - targetX) + Math.abs(y - targetY) < .025;
      if (settled) { x = targetX; y = targetY; }
      scene!.style.setProperty('--depth-x', x + 'px');
      scene!.style.setProperty('--depth-y', y + 'px');
      frame = settled ? 0 : requestAnimationFrame(render);
      if (settled) previous = 0;
    }
    function aim(nextX: number, nextY: number) {
      targetX = nextX;
      targetY = nextY;
      if (!frame) frame = requestAnimationFrame(render);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      aim((event.clientX / window.innerWidth - .5) * 16, (event.clientY / window.innerHeight - .5) * 12);
    }
    const rest = () => aim(0, 0);
    function stop() {
      cancelAnimationFrame(frame);
      frame = previous = x = y = targetX = targetY = 0;
      scene!.style.removeProperty('--depth-x');
      scene!.style.removeProperty('--depth-y');
      scene!.removeEventListener('pointermove', move);
      scene!.removeEventListener('pointerleave', rest);
    }
    function sync() {
      stop();
      scene!.toggleAttribute('data-paused', !visible || document.hidden);
      if (visible && !document.hidden && input.matches) {
        scene!.addEventListener('pointermove', move);
        scene!.addEventListener('pointerleave', rest);
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(scene);
    input.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      input.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      stop();
    };
  }, []);
  return ref;
}
