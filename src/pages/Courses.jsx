const courses = [
  { code: 'CS301', title: 'Web Application Development', credits: 3, instructor: 'Department of Computer Science', category: 'Development' },
  { code: 'CS302', title: 'Numerical Computing', credits: 3, instructor: 'Department of Computer Science', category: 'Computing' },
  { code: 'CS303', title: 'Parallel and Distributed Computing', credits: 3, instructor: 'Department of Computer Science', category: 'Computing' },
  { code: 'CS304', title: 'Digital Forensics', credits: 3, instructor: 'Department of Computer Science', category: 'Security' }
];

export default function Courses() {
  return <section><div className="page-heading"><div><p className="eyebrow">ACADEMIC CATALOGUE</p><h1>Available courses</h1><p>Explore courses offered in the current semester.</p></div><span className="count-badge">{courses.length} courses</span></div>
    <div className="course-grid">{courses.map(({ code, title, credits, instructor, category }) => <article className="course-card" key={code}><div className="course-top"><span className="course-icon">▤</span><span className="category-pill">{category}</span></div><p className="course-code">{code}</p><h2>{title}</h2><p className="instructor">{instructor}</p><div className="course-footer"><span>{credits} credit hours</span><span className="course-status">Available</span></div></article>)}</div>
  </section>;
}
