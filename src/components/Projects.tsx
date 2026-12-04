import { ChatScene, CalculatorScene, PortfolioScene } from './ProjectScenes';
import { useRef } from 'react';
import '../styles/showcase.css';
import { useDashboardSequence } from '../hooks/useDashboardSequence';
import { ExternalLink, Github, Maximize2, X } from 'lucide-react';

const projects = [
  { slug: 'villa', category: 'Residential management', title: 'Society Management Portal',
    description: 'A shared workspace for residents and admins to manage maintenance records, payments, and society notices.', tags: ['React', 'Firebase', 'Role-based access'],
    demo: 'https://shubhvilla.onrender.com', github: 'https://github.com/INDRAMANI538/ShubhVilla' },
  { slug: 'chat', category: 'Real-time messaging', title: 'Global Chat App',
    description: 'A full-stack chat app with sign-in, group conversations, media sharing, and instant delivery over WebSockets.', tags: ['React', 'Redux', 'Node.js', 'Socket.io'],
    demo: 'https://chatingapp-nd9d.onrender.com', github: 'https://github.com/INDRAMANI538/Chatingapp' },
  { slug: 'calc', category: 'Web utility', title: 'Calculator App',
    description: 'A responsive calculator for everyday arithmetic, with a calculation history and downloadable results.', tags: ['React', 'TypeScript', 'CSS'],
    demo: 'https://indracalculator.netlify.app', github: 'https://github.com/INDRAMANI538/INDRAcalculator' },
  { slug: 'folio', category: 'Personal website', title: 'Personal Portfolio',
    description: 'My evolving home on the web, bringing together project demos, design work, and my engineering journey.', tags: ['React', 'TypeScript', 'CSS'],
    demo: 'https://portfolio-lihfwlxlo-indramani538s-projects.vercel.app/', github: 'https://github.com/INDRAMANI538/Portfolio' },
];

type Project = typeof projects[number];

function ProjectLinks({ project }: { project: Project }) {
  return <div className="work-actions">
    <a href={project.demo} aria-label={'Live demo of ' + project.title}>Live demo <ExternalLink size={15} /></a>
    <a href={project.github} aria-label={'Source code for ' + project.title}><Github size={16} />Source code</a>
  </div>;
}

const dashboardAlt = 'Shubh Villa admin dashboard with maintenance collections, recent payments and quick actions';

function DashboardImage() {
  return <img width="1000" height="485" src="/images/shubh-villa-1000.webp"
    srcSet="/images/shubh-villa-640.webp 640w, /images/shubh-villa-1000.webp 1000w"
    sizes="auto, 90vw" alt={dashboardAlt} loading="lazy" decoding="async" />;
}

function Dashboard() {
  const stage = useDashboardSequence();
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <figure className="dashboard-stage" ref={stage}>
      <div className="dashboard-plane"><DashboardImage /></div>
      <div className="dashboard-detail" aria-hidden="true"><DashboardImage /></div>
      <figcaption>Administrator workspace <span>Quick Actions</span></figcaption>
      <button className="inspect-dashboard" type="button" onClick={() => dialog.current?.showModal()}>
        <Maximize2 size={16} /> Inspect dashboard
      </button>
    </figure>
    <dialog ref={dialog} className="dashboard-dialog" aria-label="Shubh Villa dashboard preview">
      <form method="dialog"><strong>Shubh Villa · Admin dashboard</strong><button autoFocus aria-label="Close dashboard preview"><X /></button></form>
      { /* The original capture stays at readable scale and pans natively on small screens. */ }
      <div className="dashboard-scroll" role="region" tabIndex={0} aria-label="Full-size dashboard screenshot"><img loading="lazy" src="/Screenshot 2025-12-29 100213.png" width="1860" height="902" alt={dashboardAlt} /></div>
    </dialog>
  </>;
}

function Flagship({ project }: { project: Project }) {
  return <article id="project-villa" className="villa-launch">
    <div className="wrap villa-head">
      <p className="product-label">{project.category}</p>
      <h3>Society Management <em>Portal.</em></h3>
      <div className="villa-summary">
        <p className="villa-description">{project.description}</p>
        <ProjectLinks project={project} />
      </div>
    </div>
    <div className="villa-sequence wrap">
      <Dashboard />
      <div className="workflow-copy">
        <p className="product-label">Shubh Villa Society</p>
        <div><h4>For residents</h4><p>Maintenance records, payments and society notices have a shared home.</p></div>
        <div><h4>For administrators</h4><p>The dashboard brings recent payments into view. Quick Actions open maintenance, verification, tenant and owner management.</p></div>
        <p className="work-stack">{project.tags.join(' · ')}</p>
      </div>
    </div>
  </article>;
}

export default function Projects() {
  const [lead, ...supporting] = projects;
  return <section id="projects" className="selected-work" aria-labelledby="work-title">
    <header className="wrap work-mast"><h2 id="work-title">Selected <em>work.</em></h2>
      <a className="text-link" href="https://github.com/INDRAMANI538"><Github size={16} />GitHub profile</a>
    </header>
    <Flagship project={lead} />
    {supporting.map(project => <article id={'project-' + project.slug} className={'work-feature work-' + project.slug} key={project.slug}>
      <div className="wrap feature-layout">
        <div className="feature-copy">
          <p className="product-label">{project.category}</p><h3>{project.title}</h3>
          <p className="feature-description">{project.description}</p>
          <p className="work-stack">{project.tags.join(' · ')}</p><ProjectLinks project={project} />
        </div>
        {project.slug === 'chat' ? <ChatScene /> : project.slug === 'calc' ? <CalculatorScene /> : <PortfolioScene />}
      </div>
    </article>)}
  </section>;
}
