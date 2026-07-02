import React, { useState, useEffect, useMemo } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Trash2, 
  ChevronRight, 
  LayoutDashboard, 
  History, 
  LogOut, 
  Award,
  BookOpen,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const GRADE_POINTS = {
  'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'P': 4, 'F': 0
};

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('cgpa_user') || 'null'));
  const [semesters, setSemesters] = useState(() => JSON.parse(localStorage.getItem('cgpa_semesters') || '[]'));
  const [view, setView] = useState('dashboard'); // 'dashboard', 'detail', 'history'
  const [selectedSemId, setSelectedSemId] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(!user);

  // Persistence
  useEffect(() => {
    localStorage.setItem('cgpa_user', JSON.stringify(user));
    localStorage.setItem('cgpa_semesters', JSON.stringify(semesters));
  }, [user, semesters]);

  // Calculations
  const stats = useMemo(() => {
    let totalWeightedPoints = 0;
    let totalCredits = 0;
    
    const semesterData = semesters.map(sem => {
      let semWeightedPoints = 0;
      let semCredits = 0;
      
      sem.subjects.forEach(sub => {
        semWeightedPoints += sub.credits * GRADE_POINTS[sub.grade];
        semCredits += sub.credits;
      });
      
      const gpa = semCredits > 0 ? semWeightedPoints / semCredits : 0;
      totalWeightedPoints += semWeightedPoints;
      totalCredits += semCredits;
      
      return { ...sem, gpa, semCredits };
    });

    const cgpa = totalCredits > 0 ? totalWeightedPoints / totalCredits : 0;
    return { cgpa, totalCredits, semesterData, totalSubjects: semesters.reduce((acc, s) => acc + s.subjects.length, 0) };
  }, [semesters]);

  const handleAddSemester = () => {
    const num = semesters.length + 1;
    const newSem = {
      id: Date.now(),
      name: `Semester ${num}`,
      number: num,
      year: '2025-2026',
      subjects: []
    };
    setSemesters([...semesters, newSem]);
  };

  const handleAddSubject = (semId, subject) => {
    setSemesters(semesters.map(s => {
      if (s.id === semId) {
        return { ...s, subjects: [...s.subjects, { ...subject, id: Date.now() }] };
      }
      return s;
    }));
  };

  const handleDeleteSubject = (semId, subId) => {
    setSemesters(semesters.map(s => {
      if (s.id === semId) {
        return { ...s, subjects: s.subjects.filter(sub => sub.id !== subId) };
      }
      return s;
    }));
  };

  const handleDeleteSemester = (id) => {
    setSemesters(semesters.filter(s => s.id !== id));
    if (selectedSemId === id) {
      setView('dashboard');
      setSelectedSemId(null);
    }
  };

  const getFeedback = (cgpa) => {
    if (cgpa >= 9) return { text: "Congratulations and keep it up!", color: "var(--success)" };
    if (cgpa >= 7.5) return { text: "Aim more", color: "var(--primary)" };
    if (cgpa >= 5.5) return { text: "Need to improve", color: "var(--warning)" };
    return { text: "Work hard", color: "var(--danger)" };
  };

  if (isAuthOpen) {
    return <AuthView onLogin={(name) => { setUser({ name }); setIsAuthOpen(false); }} />;
  }

  const selectedSem = semesters.find(s => s.id === selectedSemId);
  const feedback = getFeedback(stats.cgpa);

  return (
    <>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <nav className="navbar">
        <div className="nav-brand">
          <GraduationCap size={32} color="var(--primary)" />
          <span>CGPA <span>Pro</span></span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ textAlign: 'right', marginRight: '1rem' }}>
            <div style={{ fontWeight: 600 }}>{user?.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Student Account</div>
          </div>
          <button className="btn btn-primary" style={{ padding: '0.5rem' }} onClick={() => setIsAuthOpen(true)}>
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      <div className="app-container">
        {view === 'dashboard' && (
          <div className="fade-in">
            <header style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h1>Academic <span style={{ color: 'var(--primary)' }}>Overview</span></h1>
                  <p>Track your cumulative performance and semester trends.</p>
                </div>
                <button className="btn btn-primary" onClick={handleAddSemester}>
                  <Plus size={20} /> Add Semester
                </button>
              </div>
            </header>

            <div className="dashboard-grid">
              {/* CGPA Card */}
              <div className="glass-card" style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Cumulative GPA</div>
                  <div style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1 }}>{stats.cgpa.toFixed(2)}</div>
                  <div style={{ marginTop: '1rem', color: feedback.color, fontWeight: 600 }}>{feedback.text}</div>
                </div>
                <div style={{ width: '150px', height: '150px' }}>
                  <Doughnut 
                    data={{
                      datasets: [{
                        data: [stats.cgpa, 10 - stats.cgpa],
                        backgroundColor: [feedback.color, 'rgba(255,255,255,0.05)'],
                        borderWidth: 0,
                        circumference: 270,
                        rotation: 225,
                      }]
                    }}
                    options={{ cutout: '80%', plugins: { tooltip: { enabled: false } } }}
                  />
                </div>
              </div>

              {/* Stats Cards */}
              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px', color: 'var(--secondary)' }}>
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Subjects</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.totalSubjects}</div>
                  </div>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--success)' }}>
                    <Award size={24} />
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Passed Credits</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.totalCredits}</div>
                  </div>
                </div>
              </div>

              {/* Chart Card */}
              <div className="glass-card" style={{ gridColumn: 'span 3', minHeight: '350px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={20} color="var(--primary)" /> GPA Trend
                  </h3>
                </div>
                <div style={{ height: '250px' }}>
                  <Line 
                    data={{
                      labels: stats.semesterData.map(s => s.name),
                      datasets: [{
                        label: 'GPA',
                        data: stats.semesterData.map(s => s.gpa),
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139, 92, 246, 0.1)',
                        fill: true,
                        tension: 0.4,
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: { min: 0, max: 10, grid: { color: 'rgba(255,255,255,0.05)' } },
                        x: { grid: { display: false } }
                      },
                      plugins: { legend: { display: false } }
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <h2>Semesters</h2>
              <div className="dashboard-grid">
                {semesters.map(sem => {
                  const semStats = stats.semesterData.find(s => s.id === sem.id);
                  return (
                    <div key={sem.id} className="glass-card" 
                      style={{ cursor: 'pointer', padding: '1.5rem' }}
                      onClick={() => { setSelectedSemId(sem.id); setView('detail'); }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase' }}>{sem.year}</div>
                        <div style={{ fontWeight: 800, color: 'var(--secondary)' }}>{semStats.gpa.toFixed(2)}</div>
                      </div>
                      <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{sem.name}</h4>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', gap: '1rem' }}>
                        <span>{sem.subjects.length} Subjects</span>
                        <span>{semStats.semCredits} Credits</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {view === 'detail' && selectedSem && (
          <div className="fade-in">
             <button onClick={() => setView('dashboard')} className="btn" style={{ marginBottom: '2rem', padding: 0, color: 'var(--text-muted)' }}>
               ← Back to Dashboard
             </button>
             <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
               <div>
                 <h1>{selectedSem.name}</h1>
                 <p>{selectedSem.year} • {selectedSem.subjects.length} Subjects</p>
               </div>
               <div style={{ display: 'flex', gap: '1rem' }}>
                 <button className="btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }} onClick={() => handleDeleteSemester(selectedSemId)}>
                   <Trash2 size={18} /> Delete Semester
                 </button>
               </div>
             </header>

             <div className="dashboard-grid">
               <div className="glass-card" style={{ gridColumn: 'span 2' }}>
                 <h3>Manage Subjects</h3>
                 <div style={{ marginTop: '2rem' }}>
                   <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                     <thead>
                       <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                         <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Subject</th>
                         <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Credits</th>
                         <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Grade</th>
                         <th style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>Points</th>
                         <th style={{ padding: '1rem 0' }}></th>
                       </tr>
                     </thead>
                     <tbody>
                       {selectedSem.subjects.map(sub => (
                         <tr key={sub.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                           <td style={{ padding: '1.25rem 0' }}>{sub.name}</td>
                           <td>{sub.credits}</td>
                           <td><span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: '6px' }}>{sub.grade}</span></td>
                           <td>{GRADE_POINTS[sub.grade] * sub.credits}</td>
                           <td style={{ textAlign: 'right' }}>
                             <button className="btn" style={{ background: 'none', color: 'var(--text-muted)' }} onClick={() => handleDeleteSubject(selectedSemId, sub.id)}>
                               <Trash2 size={16} />
                             </button>
                           </td>
                         </tr>
                       ))}
                       {selectedSem.subjects.length === 0 && (
                         <tr>
                            <td colSpan="5" style={{ padding: '4rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                               No subjects added yet. Add your first subject below.
                            </td>
                         </tr>
                       )}
                     </tbody>
                   </table>
                 </div>
               </div>

               <div className="glass-card">
                  <h3>Add Subject</h3>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    handleAddSubject(selectedSemId, {
                      name: formData.get('name'),
                      credits: parseInt(formData.get('credits')),
                      grade: formData.get('grade')
                    });
                    e.target.reset();
                  }} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Subject Name</label>
                      <input name="name" required style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white' }} placeholder="e.g. Data Structures" />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Credits</label>
                        <input name="credits" type="number" min="1" max="10" required style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white' }} placeholder="3" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Grade</label>
                        <select name="grade" required style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white' }}>
                          {Object.keys(GRADE_POINTS).map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }}>
                      Add Subject
                    </button>
                  </form>
               </div>
             </div>
          </div>
        )}
      </div>
    </>
  );
}

function AuthView({ onLogin }) {
  const [name, setName] = useState('');

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
      <div className="glass-card" style={{ width: '100%', maxWidth: '450px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '20px', marginBottom: '1.5rem' }}>
            <GraduationCap size={44} color="var(--primary)" />
          </div>
          <h1>Welcome</h1>
          <p>Sign in to manage your academic journey.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onLogin(name); }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Student Name</label>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name" 
              style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', fontSize: '1rem' }} 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1rem' }}>
            Start Calculating
          </button>
        </form>
        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Session data will be saved locally.
        </div>
      </div>
    </div>
  );
}

export default App;
