import { ArrowUpRight, Layers, Monitor, Smartphone, Waypoints } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/capabilities.css';

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const [compact, setCompact] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [wireframe, setWireframe] = useState(false);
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
        <div className="signal-path" role="group" aria-label="Chat message flow">
          <span>Sender</span><div><Waypoints aria-hidden="true" /><strong>Socket.io</strong></div><span>Group</span>
        </div>
        <p className="cap-note">Global Chat delivers messages to group conversations over WebSockets.</p>
        <a href="#project-chat">Explore Global Chat <ArrowUpRight /></a>
      </article>
      <article className="cap cap-mobile">
        <div className="phone-study" data-large={largeText} aria-hidden="true"><span /><b>Aa</b><i /><i /></div>
        <div><h3>Mobile</h3><p>Kotlin · Android development</p>
          <button className="wire-switch" aria-pressed={largeText} onClick={() => setLargeText(!largeText)}>Larger text preview</button>
        </div>
      </article>
      <article className="cap cap-design">
        <div><h3>Design</h3><p>Figma · UI/UX design · Wireframing</p>
          <button className="wire-switch" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}><Layers size={16}/> Wireframe view</button>
        </div>
        <div className="type-study" data-wire={wireframe} aria-hidden="true"><b>Aa</b><span /><i /><i /><i /></div>
      </article>
    </div>
  </section>;
}
