import { Code2, Database, PenTool, Smartphone } from 'lucide-react';

const groups = [
  { title: 'Frontend', icon: Code2, skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'] },
  { title: 'Backend', icon: Database, skills: ['Node.js', 'Firebase', 'Python', 'Socket.io'] },
  { title: 'Mobile', icon: Smartphone, skills: ['Kotlin', 'Android development'] },
  { title: 'Design', icon: PenTool, skills: ['Figma', 'UI/UX design', 'Wireframing'] },
];

export default function Skills() {
  return <section className="wrap section" id="skills"><p className="eyebrow">Skills</p><h2>My <em>toolkit.</em></h2>
    <div className="skill-grid">{groups.map(({ title, icon: Icon, skills }) =>
      <article key={title}><Icon className="skill-icon" size={25} /><h3>{title}</h3><p>{skills.join(' · ')}</p></article>
    )}</div>
  </section>;
}
