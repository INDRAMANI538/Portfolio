import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['projects', 'Work'], ['about', 'About'], ['skills', 'Skills'],
  ['education', 'Education'], ['certificates', 'Certificates'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 56rem)');
    const close = () => setOpen(false);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">is.</span>Indramani Singh
        </a>
        <nav id="navigation" aria-label="Main navigation" className={open ? 'navigation open' : 'navigation'}>
          {links.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="header-contact" href="#contact" onClick={() => setOpen(false)}>Get in touch</a>
          <button className="menu-toggle" ref={trigger} type="button" aria-controls="navigation"
            aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
