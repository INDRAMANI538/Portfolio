import { useProjectSequence, type CreateTracks } from '../hooks/useProjectSequence';
import '../styles/project-scenes.css';

function enter(start: number, end: number, from: string): Keyframe[] {
  return [
    { opacity: 0, transform: from },
    { offset: start, opacity: 0, transform: from },
    { offset: end, opacity: 1, transform: 'none' },
    { offset: 1, opacity: 1, transform: 'none' },
  ];
}

const chat: CreateTracks = track => [
  track('.chat-window', [{ transform: 'rotateY(-16deg) rotateZ(-4deg) scale(.86)' }, { offset: .65, transform: 'rotateY(-5deg) rotateZ(-2deg)' }, { transform: 'none' }]),
  ...['.first-message', '.reply', '.last-message'].map((selector, i) => {
    const start = .19 + i * .13;
    const from = i === 1 ? 'translate(16%,38%)' : 'translate(-12%,38%)';
    return track(selector, enter(start, start + .13, from));
  }),
];

const keys = [
  { id: 'eight', value: '8', progress: .19 }, { id: 'multiply', value: '8 ×', progress: .31 },
  { id: 'six', value: '8 × 6', progress: .43 }, { id: 'equals', value: '48', progress: .55 },
] as const;

const calculator: CreateTracks = track => [
  track('.instrument', [{ transform: 'rotateY(25deg) rotateZ(-9deg) scale(.88)' }, { offset: .7, transform: 'none' }, { transform: 'none' }]),
  track('.equation b', enter(.53, .64, 'translateY(.15em)')),
  ...keys.flatMap(({ id, progress }, index) => {
    const next = keys[index + 1]?.progress;
    const display: Keyframe[] = [{ opacity: 0, easing:'steps(1,end)' }, { offset:progress, opacity:1, easing:'steps(1,end)' }];
    if (next) display.push({ offset: next, opacity: 0 });
    display.push({ opacity: next ? 0 : 1 });
    return [
      track('.read-' + id, display),
      track('.key-' + id, [{ opacity:0 }, { offset:progress-.025, opacity:0 }, { offset:progress, opacity:.95 }, { offset:progress+.075, opacity:0 }, { opacity:0 }]),
    ];
  }),
];

const portfolio: CreateTracks = track => [
  track('.browser-print', [{ transform:'translateX(7%) rotateY(-15deg) scale(.91)' }, { offset:.68, transform:'none' }, { transform:'none' }]),
  track('.phone-print', enter(.22, .64, 'translate(-36%,30%) rotate(6deg) scale(.78)')),
];

export function ChatScene() {
  const ref = useProjectSequence(chat);
  return <figure ref={ref} className="product-scene chat-scene">
    <img className="chat-window" src="/images/chat-520.webp" srcSet="/images/chat-520.webp 520w, /images/chat-680.webp 680w" sizes="(max-width:48rem) 56vw, 27vw" width="680" height="709" loading="lazy" alt="Global Chat conversation window" />
    <div className="exchange">
      <p className="first-message">Ready to review the layout?</p>
      <p className="reply">Yes, share it here.</p>
      <p className="last-message">Let’s start with mobile.</p>
    </div>
    <figcaption>Illustrative group conversation</figcaption>
  </figure>;
}

export function CalculatorScene() {
  const ref = useProjectSequence(calculator);
  return <figure ref={ref} className="product-scene calc-scene">
    <div className="equation" aria-hidden="true"><small>8 × 6</small><b>48</b></div>
    <div className="instrument" aria-hidden="true">
      <img src="/images/calculator-430.webp" width="430" height="582" loading="lazy" alt="" />
      <div className="calc-display"><span>0</span>{keys.map(key => <span className={'read-' + key.id} key={key.id}>{key.value}</span>)}</div>
      {keys.map(key => <i key={key.id} className={'key-light key-' + key.id}/>)}
    </div>
    <figcaption>Keypad study · 8 × 6 = 48</figcaption>
  </figure>;
}

export function PortfolioScene() {
  const ref = useProjectSequence(portfolio);
  return <figure ref={ref} className="product-scene folio-scene">
    <div className="browser-print"><div className="browser-rail" aria-hidden="true"><i/><i/><i/></div>
      <img src="/images/folio-1440.webp" width="1100" height="688" loading="lazy" alt="Desktop portfolio with a wide cinematic portrait and editorial introduction" /></div>
    <div className="phone-print"><img src="/images/folio-390.webp" width="320" height="693" loading="lazy" alt="Mobile composition with the portrait above the introduction and work actions" /></div>
    <figcaption>Responsive portfolio · Desktop and mobile</figcaption>
  </figure>;
}
