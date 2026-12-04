import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return <footer className="closing-footer"><div className="wrap">
    <span>© {new Date().getFullYear()} Indramani Singh</span>
    <nav aria-label="Social profiles"><a href="https://github.com/indramani538">GitHub</a><a href="https://www.linkedin.com/in/indramani-singh-625080359/">LinkedIn</a><a href="https://instagram.com/indramani538">Instagram</a></nav>
    <a className="return-home" href="#home">Back to top <ArrowUp size={16}/></a>
  </div></footer>;
}
