import { Code2, Database, PenTool, Smartphone } from 'lucide-react';

import { useScrollAnimation } from '../hooks/useScrollAnimation';

const groups = [
  { title: 'Frontend', icon: Code2, skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'] },
  { title: 'Backend', icon: Database, skills: ['Node.js', 'Firebase', 'Python', 'Socket.io'] },
  { title: 'Mobile', icon: Smartphone, skills: ['Kotlin', 'Android development'] },
  { title: 'Design', icon: PenTool, skills: ['Figma', 'UI/UX design', 'Wireframing'] },
];

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  return <section ref={ref} data-revealed={isVisible} className="wrap section" id="skills"><p className="eyebrow">Skills</p><h2 className="reveal-mask"><span>My <em>toolkit.</em></span></h2>
    <div className="skill-grid reveal-stagger">{groups.map(({ title, icon: Icon, skills }) =>
      <article key={title}><Icon className="skill-icon" size={25} /><h3>{title}</h3><p>{skills.join(' · ')}</p></article>
    )}</div>
  </section>;
}
