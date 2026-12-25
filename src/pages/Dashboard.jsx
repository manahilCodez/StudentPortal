
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { useStudents } from '../context/StudentContext';

export default function Dashboard() {
  const { students } = useStudents();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const dummyAnnouncements = [
      {
        id: 1,
        title: 'Spring Semester Registration',
        body: 'Registration for the Spring Semester is now open. Students are requested to complete their registration before the deadline.'
      },
      {
        id: 2,
        title: 'Library Hours Extended',
        body: 'The university library will remain open until 8 PM during examination week to help students prepare for their exams.'
      },
      {
        id: 3,
        title: 'Career Development Workshop',
        body: 'A career development workshop will be held on campus. Students can learn about CV writing, interview skills, and professional development.'
      },
      {
        id: 4,
        title: 'Campus Clean-Up Day',
        body: 'Join the university community for a campus clean-up activity. All students are encouraged to participate.'
      }
    ];

    setPosts(dummyAnnouncements);
    setLoading(false);
  }, []);

  const activeStudents = students.filter(
    ({ status }) => status === 'Active'
  ).length;

  const programs = [...new Set(
    students.map(({ program }) => program)
  )].length;

  const latestStudents = [...students].slice(-3).reverse();

  return (
    <>
      <section className="welcome-panel">
        <div>
          <p className="eyebrow">STUDENT INFORMATION SYSTEM</p>
          <h1>Welcome to CampusConnect</h1>
          <p>
            One place to explore student records, courses and campus updates.
          </p>
        </div>

        <Link className="primary-btn" to="/students">
          Manage students <span>→</span>
        </Link>
      </section>

      <section className="stats-grid">
        <StatCard
          label="Total students"
          value={students.length}
          note="Registered records"
          icon="♙"
        />

        <StatCard
          label="Active students"
          value={activeStudents}
          note="Currently enrolled"
          icon="✓"
        />

        <StatCard
          label="Programs"
          value={programs}
          note="Different degree programs"
          icon="▦"
        />

        <StatCard
          label="Courses"
          value="4"
          note="Available this semester"
          icon="▤"
        />
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">DIRECTORY</p>
              <h2>Recently added students</h2>
            </div>

            <Link to="/students" className="text-link">
              View all →
            </Link>
          </div>

          {latestStudents.map(({ id, name, program, semester }) => (
            <div className="student-row" key={id}>
              <div className="avatar">
                {name.split(' ').map(part => part[0]).join('').slice(0, 2)}
              </div>

              <div className="student-info">
                <strong>{name}</strong>
                <small>{program}</small>
              </div>

              <span className="semester-pill">
                Semester {semester}
              </span>
            </div>
          ))}
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">CAMPUS FEED</p>
              <h2>Announcements</h2>
            </div>

            <span className="live-dot">Campus Updates</span>
          </div>

          {loading && (
            <p className="state-message">
              Loading announcements...
            </p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && posts.map(({ id, title, body }) => (
            <div className="announcement" key={id}>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          ))}
        </article>
      </section>
    </>
  );
}