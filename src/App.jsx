import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Courses from './pages/Courses';

export default function App() {
  return <div className="app-shell"><Navbar /><main className="main-content"><Routes><Route path="/" element={<Dashboard />} /><Route path="/students" element={<Students />} /><Route path="/courses" element={<Courses />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main><footer className="footer">© 2026 CampusConnect · Student Portal Demo</footer></div>;
}
