import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { useHeroDepth } from '../hooks/useHeroDepth';
import '../styles/hero.css';

export default function Hero() {
  const scene = useHeroDepth();

  return (
    <section id="home" className="launch" ref={scene} aria-labelledby="hero-name">
      <div className="launch-field" aria-hidden="true" />
      <div className="launch-art">
        <div className="launch-depth">
          <img src="/images/indramani-594.webp"
            srcSet="/images/indramani-360.webp 360w, /images/indramani-594.webp 594w"
            sizes="(max-width: 42rem) 95vw, 58vw" width="594" height="679"
            fetchPriority="high" alt="Indramani Singh at work in a university lab" />
        </div>
      </div>
      <div className="launch-fold"><img className="engraving" src="/images/engraving.svg" width="900" height="580" alt="" /></div>
      <div className="launch-inner">
        <div className="launch-copy">
          <p className="launch-role">Full-stack developer</p>
          <h1 id="hero-name">
            <span className="launch-line"><span>Indramani</span></span>{' '}
            <span className="launch-line"><em>Singh.</em></span>
          </h1>
          <p className="launch-intro">I’m a computer engineering student in Noida. I build real-time web apps, Android experiences, and the interfaces that bring them to life.</p>
          <div className="launch-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
            <a className="launch-resume" href="https://drive.google.com/file/d/138qaXjImLi9AXd-jlLLWxLagv760qPtR/view?usp=sharing" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="launch-footer">
          <p><span className="work-status">Open to work</span><span>Noida, India</span></p>
          <div className="hero-socials" role="group" aria-label="Social profiles">
            <a href="https://github.com/indramani538" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/indramani-singh-625080359/" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="mailto:sindramani07@gmail.com" aria-label="Email Indramani"><Mail size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
