import { ArrowUpRight, Monitor, Send, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/capabilities.css';

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const [compact, setCompact] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [design, setDesign] = useState<'Wireframe' | 'Type' | 'Interface'>('Interface');
  const [message, setMessage] = useState(0);
  return <section ref={ref} data-revealed={isVisible} className="wrap section capabilities" id="skills">
    <p className="eyebrow">Capabilities</p>
    <h2 className="reveal-mask"><span>My <em>toolkit.</em></span></h2>
    <div className="cap-grid reveal-stagger">
      <article className="cap cap-front">
        <h3>Frontend</h3><p>React · TypeScript · JavaScript · HTML &amp; CSS · Tailwind CSS</p>
        <div className="layout-lab">
          <div className="preview-controls" role="group" aria-label="Preview layout">
            <button aria-label="Wide layout" aria-pressed={!compact} onClick={() => setCompact(false)}><Monitor size={17} /></button>
            <button aria-label="Compact layout" aria-pressed={compact} onClick={() => setCompact(true)}><Smartphone size={16} /></button>
          </div>
          <div className="mini-site" data-compact={compact} aria-hidden="true">
            <div><small>Full-stack developer</small><b>Indramani<br /><i>Singh.</i></b></div>
            <img loading="lazy" src="/images/indramani-360.webp" width="360" height="412" alt="" />
          </div>
        </div>
        <a href="#project-folio">Explore Personal Portfolio <ArrowUpRight /></a>
      </article>
      <article className="cap cap-back">
        <h3>Backend</h3><p>Node.js · Firebase · Python · Socket.io</p>
        <div className="routing-demo" key={message} data-sent={message > 0}>
          <svg aria-hidden="true" viewBox="0 0 300 98">
            <g fill="none" stroke="currentColor">{['M15 49H118','M148 49C205 49 203 14 277 14','M148 49H277','M148 49C205 49 203 84 277 84'].map((path,i) =>
              <g key={path}><path d={path}/><path className={i === 0 ? 'packet outgoing' : 'packet incoming'} pathLength="1" d={path}/></g>)}</g>
            <g fill="#cbd9cd">{[[15,49],[277,14],[277,49],[277,84]].map(([cx,cy]) => <circle key={cx+','+cy} cx={cx} cy={cy} r="4"/>)}</g>
            <rect x="114" y="30" width="38" height="38" rx="11" fill="#d5e5d4"/><path d="m136 34-14 19h10l-3 11 15-21h-11z" fill="#22372d"/>
          </svg>
          <div className="route-labels"><span>Sender</span><strong>Socket.io</strong><span>Group</span></div>
        </div>
        <button className="route-action" onClick={() => setMessage(message + 1)}><Send size={15}/> Send test message</button>
        <span className="route-status" role="status">{message > 0 ? 'Preview delivered to group' : 'Local message preview'}</span>
        <p className="cap-note">Global Chat delivers messages to group conversations over WebSockets.</p>
        <a href="#project-chat">Explore Global Chat <ArrowUpRight /></a>
      </article>
      <article className="cap cap-mobile">
        <div className="phone-study" data-large={largeText} aria-hidden="true"><span /><small>Display</small><b>Aa</b><i /><i /><small>{largeText ? 'Large' : 'Standard'}</small></div>
        <div><h3>Mobile</h3><p>Kotlin · Android development</p>
          <button className="wire-switch" aria-pressed={largeText} onClick={() => setLargeText(!largeText)}>Larger text preview</button>
        </div>
      </article>
      <article className="cap cap-design">
        <div><h3>Design</h3><p>Figma · UI/UX design · Wireframing</p>
          <div className="design-modes" role="group" aria-label="Design preview">{(['Wireframe','Type','Interface'] as const).map(mode =>
            <button key={mode} aria-pressed={design === mode} onClick={() => setDesign(mode)}>{mode}</button>)}</div>
        </div>
        <div className="print-study" data-mode={design} aria-hidden="true"><span>Personal portfolio</span>
          <b>{design === 'Type' ? 'Aa.' : 'Singh.'}</b><div className="print-lines"/><div className="print-swatch"/></div>
      </article>
    </div>
  </section>;
}
