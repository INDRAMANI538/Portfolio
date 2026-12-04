import { useProjectSequence, type CreateTracks } from './useProjectSequence';

const dashboard: CreateTracks = track => {
  return [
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
};

export function useDashboardSequence() {
  return useProjectSequence(dashboard, '(min-width: 56rem) and (hover:hover) and (prefers-reduced-motion:no-preference)');
}
