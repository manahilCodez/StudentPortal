import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink to="/" className="brand"><span className="brand-mark">C</span> CampusConnect</NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/students">Students</NavLink>
        <NavLink to="/courses">Courses</NavLink>
      </nav>
    </header>
  );
}
