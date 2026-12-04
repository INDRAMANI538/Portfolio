import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/identity.css';

export default function About() {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section id="about" className="identity" ref={ref} data-revealed={isVisible}>
      <div className="wrap identity-inner">
        <p className="eyebrow">About me</p>
        <h2>From wireframe<br /><span className="reveal-mask"><span>to <em>interface.</em></span></span></h2>
        <div className="interface-study" aria-hidden="true">
          <div className="plane plane-base" /><div className="plane plane-mesh" />
          <div className="plane plane-face"><i /><b /><span /></div>
        </div>
        <div className="identity-prose">
          <p>I’m Indramani, a developer studying computer engineering at Noida International University.</p>
          <p>I like working on both sides of an application, from the first wireframe in Figma to the data that powers the finished interface. My projects range from a real-time chat app to a portal for managing everyday life in a housing society.</p>
        </div>
      </div>
    </section>
  );
}
