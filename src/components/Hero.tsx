import { Braces, Code2, Database, Download, Figma, FolderOpen, Github, Linkedin, Mail, MapPin, Smartphone } from 'lucide-react';

export default function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" aria-hidden="true" />Full-stack developer</p>
            <h1>Indramani<br /><em>Singh</em><span className="name-period">.</span></h1>
            <p className="intro">I’m a computer engineering student in Noida. I build real-time web apps, Android experiences, and the interfaces that bring them to life.</p>
            <div className="actions">
              <a className="button primary" href="#projects"><FolderOpen size={18} />Explore my work</a>
              <a className="button secondary" href="https://drive.google.com/file/d/138qaXjImLi9AXd-jlLLWxLagv760qPtR/view?usp=sharing" target="_blank" rel="noreferrer"><Download size={17} />View résumé</a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href="https://github.com/indramani538" aria-label="GitHub"><Github size={19} /></a>
              <a href="https://www.linkedin.com/in/indramani-singh-625080359/" aria-label="LinkedIn"><Linkedin size={19} /></a>
              <a href="mailto:sindramani07@gmail.com" aria-label="Email Indramani"><Mail size={19} /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="photo-mat">
              <img className="portrait-photo" src="/images/indramani-594.webp"
                srcSet="/images/indramani-360.webp 360w, /images/indramani-594.webp 594w"
                sizes="(max-width: 42rem) 85vw, (max-width: 64rem) 36vw, 390px"
                width="594" height="679" fetchPriority="high" alt="Indramani Singh at work in a university lab" />
              <span className="viewfinder tl" /><span className="viewfinder tr" />
              <span className="viewfinder bl" /><span className="viewfinder br" />
              <span className="availability"><i />Open to work</span>
            </div>
            <figcaption><MapPin size={15} />Noida, India<span className="caption-line" aria-hidden="true" /><Code2 size={18} /></figcaption>
          </figure>
        </div>
      </section>
      <div className="tool-strip" aria-label="Core technologies"><div className="wrap strip-inner">
        <span><Code2 />React</span><span><Braces />TypeScript</span><span><Database />Firebase</span><span><Smartphone />Kotlin</span><span><Figma />Figma</span>
      </div></div>
    </>
  );
}
