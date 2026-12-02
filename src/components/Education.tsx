const milestones = [
  ['2023', 'Matriculation (Class 10)', 'CBSE Board', 'Secondary education with an emphasis on mathematics and science.'],
  ['2023 – Present', 'Diploma in Computer Engineering', 'Noida International University', 'Web technologies, software development, and Android applications.'],
  ['Planned', 'B.Tech in Computer Science', 'Software development & AI', 'My next academic goal, with a focus on AI, cloud computing, and system architecture.'],
];

export default function Education() {
  return <section className="study-chapter" id="education"><div className="wrap section study-layout">
    <div><p className="eyebrow">Education</p><h2>Learning <em>path.</em></h2></div>
    <ol className="study-list">{milestones.map(([year, title, school, detail]) =>
      <li key={year}><span className="meta">{year}</span><div><h3>{title}</h3><strong>{school}</strong><p>{detail}</p></div></li>
    )}</ol>
  </div></section>;
}
