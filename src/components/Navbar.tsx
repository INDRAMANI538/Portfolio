import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import '../styles/navigation.css';

const links = [
  ['projects', 'Work'], ['about', 'About'], ['education', 'Education'],
  ['certificates', 'Certificates'], ['skills', 'Skills'], ['contact', 'Get in touch'],
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const scrollBeforeMenu = useRef(0);
  const brand = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sections = ['home', ...links.map(([id]) => id)].map(id => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const line = Math.min(innerHeight * .28, 180);
      const current = sections.reduce((id, section) =>
        section && section.getBoundingClientRect().top <= line ? section.id : id, 'home');
      const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? 'contact' : current);
      setCompact(scrollY > 48);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    // On a fresh deep link, React can mount the target after the browser's fragment lookup.
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (location.hash && navigation?.type === 'navigate') {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    const desktop = matchMedia('(min-width: 56rem)');
    function resize() {
      if (desktop.matches && menu.current?.open) {
        menu.current.close();
        brand.current?.focus({ preventScroll: true });
      }
    }
    desktop.addEventListener('change', resize);
    return () => desktop.removeEventListener('change', resize);
  }, []);

  function dismiss() {
    menu.current?.close();
    window.scrollTo({ top: scrollBeforeMenu.current, behavior: 'instant' });
  }

  function follow(id: string) {
    menu.current?.close();
    const section = document.getElementById(id);
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }

  return <header className="aura-nav" data-compact={compact}>
    <div className="nav-shell">
      <a ref={brand} className="nav-signature" href="#home" aria-current={active === 'home' ? 'location' : undefined}>Indramani <i>Singh.</i></a>
      <nav aria-label="Main navigation" className="desk-links">{links.slice(0,-1).map(([id,label]) =>
        <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav>
      <a className="nav-contact" aria-current={active === 'contact' ? 'location' : undefined} href="#contact">Get in touch <ArrowUpRight size={15}/></a>
      <button className="nav-toggle" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="mobile-nav" aria-expanded={open}
        onClick={() => { scrollBeforeMenu.current = scrollY; menu.current?.showModal(); setOpen(true); }}><Menu size={20}/></button>
    </div>
    <dialog ref={menu} id="mobile-nav" aria-label="Site navigation" onCancel={event => { event.preventDefault(); dismiss(); }} onClose={() => setOpen(Boolean(menu.current?.open))}>
      <div className="menu-head"><span>Navigation</span><button autoFocus aria-label="Close navigation" onClick={dismiss}><X /></button></div>
      <nav aria-label="Mobile navigation">{links.map(([id,label]) =>
        <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined} onClick={() => follow(id)}>{label}<ArrowUpRight /></a>)}</nav>
    </dialog>
  </header>;
}
