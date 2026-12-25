import { useMemo, useState } from 'react';
import { useStudents } from '../context/StudentContext';

const emptyForm = { name: '', email: '', program: 'BS Computer Science', semester: '1', status: 'Active' };

export default function Students() {
  const { students, addStudent } = useStudents();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  const filteredStudents = useMemo(() => students
    .filter(({ name, email, program }) => `${name} ${email} ${program}`.toLowerCase().includes(search.toLowerCase()))
    .filter(({ status }) => statusFilter === 'All' || status === statusFilter), [students, search, statusFilter]);

  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setMessage("Please enter the student's name and email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    addStudent({ ...form, name: form.name.trim(), semester: Number(form.semester) });
    setForm(emptyForm);
    setMessage('Student added successfully.');
  };

  const firstActiveStudent = students.find(({ status }) => status === 'Active');
  const { name: featuredName = 'No active student' } = firstActiveStudent || {};

  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">RECORD MANAGEMENT</p><h1>Student directory</h1><p>Search, filter and add student records.</p></div><span className="count-badge">{students.length} records</span></div>
      <div className="students-layout">
        <article className="panel directory-panel"><div className="toolbar"><input aria-label="Search students" placeholder="Search name, email or program..." value={search} onChange={(e) => setSearch(e.target.value)} /><select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All</option><option>Active</option><option>On Leave</option></select></div>
          <div className="table-wrap"><table><thead><tr><th>Student</th><th>Program</th><th>Semester</th><th>Status</th></tr></thead><tbody>
            {filteredStudents.map(({ id, name, email, program, semester, status }) => <tr key={id}><td><strong>{name}</strong><small className="table-email">{email}</small></td><td>{program}</td><td>{semester}</td><td><span className={`status ${status === 'Active' ? 'active' : 'leave'}`}>{status}</span></td></tr>)}
            {filteredStudents.length === 0 && <tr><td colSpan="4" className="empty-state">No students match your search.</td></tr>}
          </tbody></table></div>
          <p className="result-note">Showing {filteredStudents.length} of {students.length} students.</p>
        </article>
        <aside className="panel form-panel"><p className="eyebrow">NEW RECORD</p><h2>Add a student</h2><form onSubmit={handleSubmit}>
          <label>Full name<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Noor Ahmed" /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@example.com" /></label>
          <label>Degree program<select name="program" value={form.program} onChange={handleChange}><option>BS Computer Science</option><option>BS Software Engineering</option><option>BS Information Technology</option><option>BBA</option></select></label>
          <label>Semester<select name="semester" value={form.semester} onChange={handleChange}>{Array.from({ length: 8 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select></label>
          <label>Status<select name="status" value={form.status} onChange={handleChange}><option>Active</option><option>On Leave</option></select></label>
          <button className="primary-btn full-btn" type="submit">Add student</button>
          {message && <p className={message.includes('successfully') ? 'success-message' : 'error-message'} role="status">{message}</p>}
        </form><div className="featured-note"><strong>Featured active student</strong><span>{featuredName}</span></div></aside>
      </div>
    </section>
  );
}
