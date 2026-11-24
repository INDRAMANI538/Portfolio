import { ExternalLink, Github } from 'lucide-react';

const projects = [
  { slug: 'villa', category: 'Residential management', title: 'Society Management Portal', image: 'shubh-villa-1000', alt: 'Shubh Villa dashboard showing resident dues, complaints, and society notices',
    description: 'A shared workspace for residents and admins to manage maintenance records, payments, and society notices.', tags: ['React', 'Firebase', 'Role-based access'],
    demo: 'https://shubhvilla.onrender.com', github: 'https://github.com/INDRAMANI538/ShubhVilla' },
  { slug: 'chat', category: 'Real-time messaging', title: 'Global Chat App', image: 'chat-680', alt: 'Global Chat App conversation window and message composer',
    description: 'A full-stack chat app with sign-in, group conversations, media sharing, and instant delivery over WebSockets.', tags: ['React', 'Redux', 'Node.js', 'Socket.io'],
    demo: 'https://chatingapp-nd9d.onrender.com', github: 'https://github.com/INDRAMANI538/Chatingapp' },
  { slug: 'calc', category: 'Web utility', title: 'Calculator App', image: 'calculator-430', alt: 'Calculator with a dark keypad, colorful operators, and history controls',
    description: 'A responsive calculator for everyday arithmetic, with a calculation history and downloadable results.', tags: ['React', 'TypeScript', 'CSS'],
    demo: 'https://indracalculator.netlify.app', github: 'https://github.com/INDRAMANI538/INDRAcalculator' },
  { slug: 'folio', category: 'Personal website', title: 'Personal Portfolio', image: 'portfolio-900', alt: 'An earlier portfolio layout with a portrait and an about section',
    description: 'My evolving home on the web, bringing together project demos, design work, and my engineering journey.', tags: ['React', 'TypeScript', 'CSS'],
    demo: 'https://portfolio-lihfwlxlo-indramani538s-projects.vercel.app/', github: 'https://github.com/INDRAMANI538/Portfolio' },
];

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">Portfolio</p><h2>Selected <em>work.</em></h2></div><a className="text-link" href="https://github.com/INDRAMANI538"><Github size={17} />GitHub profile</a></div>
      <div className="project-grid">{projects.map(project =>
        <article className="project-card" key={project.slug}>
          <div className={'project-art art-' + project.slug}><img src={'/images/' + project.image + '.webp'} alt={project.alt} loading="lazy" decoding="async" /></div>
          <div className="card-body">
            <p className="meta">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>
            <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <div className="project-links"><a href={project.demo} aria-label={'Live demo of ' + project.title}><ExternalLink size={16} />Live demo</a><a href={project.github} aria-label={'Source code for ' + project.title}><Github size={16} />Source code</a></div>
          </div>
        </article>
      )}</div>
    </section>
  );
}
