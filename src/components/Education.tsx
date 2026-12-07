const milestones = [
  ['2023', 'Matriculation (Class 10)', 'CBSE Board', 'Secondary education with an emphasis on mathematics and science.'],
  ['2023 – 2026', 'Diploma in Computer Science and Engineering', 'Noida International University', 'Completed diploma studies with a focus on programming, web technologies and software development.'],
  ['2026 – Present', 'B.Tech in Computer Science and Engineering', 'Noida International University', 'Currently pursuing a bachelor’s degree, developing my knowledge of algorithms, software engineering and computer systems.'],
];

export default function Education() {
  return <section className="study-chapter" id="education"><div className="wrap section study-layout">
    <div><p className="eyebrow">Education</p><h2>Learning <em>path.</em></h2></div>
    <ol className="study-list">{milestones.map(([year, title, school, detail]) =>
      <li key={year}><span className="meta">{year}</span><div><h3>{title}</h3><strong>{school}</strong><p>{detail}</p></div></li>
    )}</ol>
  </div></section>;
}
