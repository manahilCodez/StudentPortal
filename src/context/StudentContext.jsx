import { createContext, useContext, useMemo, useState } from 'react';

const StudentContext = createContext(null);
const initialStudents = [
  { id: 1, name: 'Ayesha Khan', email: 'ayesha@example.com', program: 'BS Computer Science', semester: 6, status: 'Active' },
  { id: 2, name: 'Hamza Ali', email: 'hamza@example.com', program: 'BS Software Engineering', semester: 4, status: 'Active' },
  { id: 3, name: 'Sara Ahmed', email: 'sara@example.com', program: 'BS Computer Science', semester: 2, status: 'On Leave' },
  { id: 4, name: 'Usman Raza', email: 'usman@example.com', program: 'BS Information Technology', semester: 8, status: 'Active' }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const addStudent = (student) => setStudents((current) => [...current, { ...student, id: Date.now() }]);
  const value = useMemo(() => ({ students, addStudent }), [students]);
  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) throw new Error('useStudents must be used inside StudentProvider');
  return context;
}
