import { useEffect, useRef } from 'react';

/** Sample native scroll once per frame, only while the desktop stage is in view. */
export function useDashboardSequence() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = ref.current;
    if (!stage || !stage.animate || !('IntersectionObserver' in window)) return;
    const enabled = matchMedia('(min-width: 56rem) and (hover:hover) and (prefers-reduced-motion:no-preference)');
    let visible = false;
    let frame = 0;
    let tracks: Animation[] = [];
    function track(selector: string, poses: Keyframe[]) {
      const animation = stage!.querySelector(selector)!.animate(poses, { duration: 1000, fill: 'both' });
      animation.pause();
      return animation;
    }
    function draw() {
      frame = 0;
      const rect = stage!.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
      tracks.forEach(animation => { animation.currentTime = progress * 1000; });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      tracks.forEach(animation => animation.cancel());
      tracks = [];
    }
    function sync() {
      stop();
      if (!enabled.matches || !visible || document.hidden) return;
      tracks = [
        track('.dashboard-plane', [
          { transform: 'translate3d(0,12%,0) rotateX(20deg) rotateY(-16deg) scale(.78)' },
          { offset: .46, transform: 'translate3d(-4%,0,0) rotateX(5deg) rotateY(-8deg) scale(.96)' },
          { offset: .77, transform: 'translate3d(-4%,0,0) rotateX(3deg) rotateY(-6deg) scale(.96)' },
          { transform: 'none' },
        ]),
        track('.dashboard-detail', [
          { opacity: 0, transform: 'translate(-16%,-10%) scale(.74)' },
          { offset: .32, opacity: 0 }, { offset: .51, opacity: 1, transform: 'translate(0,0) scale(1)' },
          { offset: .73, opacity: 1 }, { opacity: 0, transform: 'translate(-14%,-6%) scale(.85)' },
        ]),
        track('.dashboard-stage figcaption', [
          { opacity: 0 }, { offset: .38, opacity: 0 }, { offset: .52, opacity: 1 },
          { offset: .72, opacity: 1 }, { opacity: 0 },
        ]),
      ];
      draw();
      addEventListener('scroll', schedule, { passive: true });
      addEventListener('resize', schedule);
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(stage);
    enabled.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      enabled.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      stop();
    };
  }, []);
  return ref;
}
