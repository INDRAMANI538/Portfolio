import { ExternalLink, Plus } from 'lucide-react';

const certificates = [
  {
    "title": "Power BI 101 - Microsoft Power BI DUAL Certification",
    "issuer": "Udemy",
    "link": "https://www.udemy.com/certificate/UC-167e93bc-ef73-409d-8616-02cf1e400189/",
    "learnings": [
      "Data modeling & relationships",
      "Interactive dashboards & reports",
      "DAX basics & calculated measures",
      "Business insights using Power BI"
    ]
  },
  {
    "title": "Google Play Academy - Store Listing Certificate",
    "issuer": "Google Play Academy",
    "link": "https://www.credential.net/273bc559-03fb-4964-81f5-e11305997414",
    "learnings": [
      "App Store Optimization (ASO)",
      "Conversion-focused store listings",
      "Feature graphics & screenshots",
      "Google Play best practices"
    ]
  },
  {
    "title": "UI/UX Design With Figma: 5+ Real World Projects",
    "issuer": "Udemy",
    "link": "https://ude.my/UC-c14b0eda-7fcb-441d-81f6-9186f3df4e2e",
    "learnings": [
      "UI principles & color systems",
      "UX thinking & wireframing",
      "Auto layout & components",
      "Real-world design projects"
    ]
  },
  {
    "title": "Modern CSS Techniques without JavaScript",
    "issuer": "LinkedIn Learning",
    "link": "https://www.linkedin.com/learning/certificates/3c41c5fcbbec0193eb5431cfd8e612444207ad22b0381a5b0d7bc58448fb9af5",
    "learnings": [
      "CSS animations & transitions",
      "Grid & Flexbox mastery",
      "Modern layout techniques",
      "Performance-friendly UI"
    ]
  },
  {
    "title": "Electronic Arts - Software Engineering Job Simulation",
    "issuer": "Forage (EA)",
    "link": "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_dcPsrRpuDXeLDYDEN_1751200032216_completion_certificate.pdf",
    "learnings": [
      "Problem solving mindset",
      "Feature design & debugging",
      "Software documentation",
      "Real-world engineering workflow"
    ]
  },
  {
    "title": "Accenture Nordics - Software Engineering Job Simulation",
    "issuer": "Forage (Accenture)",
    "link": "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_dcPsrRpuDXeLDYDEN_1750906466551_completion_certificate.pdf",
    "learnings": [
      "Enterprise software practices",
      "Client-focused development",
      "Agile & SDLC exposure",
      "Technical decision making"
    ]
  },
  {
    "title": "AWS - Solutions Architecture Job Simulation",
    "issuer": "Forage (AWS)",
    "link": "https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_dcPsrRpuDXeLDYDEN_1766919044261_completion_certificate.pdf",
    "learnings": [
      "Cloud architecture basics",
      "Security & scalability concepts",
      "AWS services overview",
      "Designing reliable systems"
    ]
  }
];

export default function Certificates() {
  return (
    <section className="wrap section proof-chapter" id="certificates">
      <p className="eyebrow">Credentials</p><h2>Selected <em>credentials.</em></h2>
      <div className="credentials">{certificates.map(cert =>
        <details key={cert.link}>
          <summary><span className="issuer">{cert.issuer}</span><span>{cert.title}</span><Plus size={18} /></summary>
          <div className="credential-detail"><ul>{cert.learnings.map(item => <li key={item}>{item}</li>)}</ul>
            <a className="text-link" href={cert.link}><ExternalLink size={16} />View certificate</a>
          </div>
        </details>
      )}</div>
    </section>
  );
}
