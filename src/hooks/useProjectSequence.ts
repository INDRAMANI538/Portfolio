import { useEffect, useRef } from 'react';

type Track = (selector: string, poses: Keyframe[]) => Animation;
export type CreateTracks = (track: Track) => Animation[];

/** Seek paused tracks only when their visible stage moves. */
export function useProjectSequence(createTracks: CreateTracks, query = '(prefers-reduced-motion:no-preference)') {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = ref.current;
    if (!stage || !stage.animate || !('IntersectionObserver' in window)) return;
    const enabled = matchMedia(query);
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
      tracks = createTracks(track);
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
  }, [createTracks, query]);
  return ref;
}
