import React, { useEffect, useState } from 'react';
import { ShieldCheck, Target, AlertTriangle, Activity, Database, CheckSquare, FileText } from 'lucide-react';

const Dashboard = ({ results }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, [results]);

  if (!results) return null;

  const { completeness, severity_summary, missing_topics, covered_topics, actual_syllabus_text } = results;

  // Smart Insights Logic
  const getSmartSummary = () => {
    if (completeness >= 90) return "Exceptional alignment! Your curriculum matches industry standards almost perfectly.";
    if (completeness >= 75) return "Strong foundation. You've covered the core essentials with only minor gaps remaining.";
    if (completeness >= 50) return "Moderate coverage. Key industry modules are missing; consider a curriculum update soon.";
    return "Significant gaps detected. This syllabus may not adequately prepare students for current industry requirements.";
  };

  const highPriorityGaps = missing_topics?.filter(t => t.severity === 'High').slice(0, 3) || [];

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  // Offset depends on mount state for animation
  const strokeDashoffset = mounted ? circumference - (completeness / 100) * circumference : circumference;
  
  const progressColor = completeness >= 80 ? '#10b981' : 
                        completeness >= 50 ? '#f59e0b' : 
                        '#ef4444';

  const totalMissing = (severity_summary?.High || 0) + (severity_summary?.Medium || 0) + (severity_summary?.Low || 0);

  const getBarWidth = (val) => {
    if (totalMissing === 0) return '0%';
    return mounted ? `${(val / totalMissing) * 100}%` : '0%';
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginTop: '32px' }}>
      
      {/* Smart Insights Banner */}
      <div className="white-panel" style={{ 
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        borderLeft: `6px solid ${progressColor}`,
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        padding: '32px'
      }}>
        <div style={{ 
          background: progressColor + '15', 
          padding: '16px', 
          borderRadius: '16px', 
          color: progressColor 
        }}>
          <Activity size={32} />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>Analysis Insight</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{getSmartSummary()}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
           <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>Overall Score</div>
           <div style={{ fontSize: '2.5rem', fontWeight: 900, color: progressColor }}>{completeness}<span style={{ fontSize: '1.2rem', opacity: 0.6 }}>/100</span></div>
        </div>
      </div>

      {/* Top Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Coverage Circular Chart */}
        <div className="white-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
             <Target size={20} color="var(--primary-btn)" /> Curriculum Depth
          </h3>
          
          <div style={{ position: 'relative', width: '180px', height: '180px' }}>
            {/* Outer dotted decorative track */}
            <svg width="180" height="180" style={{ position: 'absolute', top: 0, left: 0 }}>
               <circle cx="90" cy="90" r={radius + 15} stroke="#e2e8f0" strokeWidth="1" fill="none" strokeDasharray="4 6" />
            </svg>
            
            <svg width="180" height="180" style={{ transform: 'rotate(-90deg)' }}>
              <circle 
                cx="90" cy="90" r={radius} 
                stroke="#f1f5f9" strokeWidth="14" fill="none" 
              />
              <circle 
                cx="90" cy="90" r={radius} 
                stroke={progressColor} strokeWidth="14" fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{completeness}%</span>
              <span style={{ fontSize: '0.8rem', color: progressColor, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Alignment</span>
            </div>
          </div>
        </div>

        {/* Priority Roadmap */}
        <div className="white-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
             <ShieldCheck size={20} color="var(--primary-btn)" /> Priority Roadmap
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {highPriorityGaps.length > 0 ? (
              highPriorityGaps.map((gap, i) => (
                <div key={i} style={{ padding: '12px', background: '#fff1f2', border: '1px solid #fda4af', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ color: '#e11d48' }}><AlertTriangle size={18} /></div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#9f1239' }}>{gap.topic}</div>
                    <div style={{ fontSize: '0.75rem', color: '#be123c', opacity: 0.8 }}>Missing critical module. Prioritize for next update.</div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--severity-low)', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
                <CheckSquare size={24} style={{ marginBottom: '8px' }} />
                <div style={{ fontWeight: 700 }}>No Critical Gaps</div>
                <div style={{ fontSize: '0.8rem' }}>Your syllabus meets all core standards.</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Target Action Grid - 3 Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
        
        {/* Actual Syllabus Column */}
        <div className="white-panel" style={{ padding: '0', overflow: 'hidden', height: '100%', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', background: '#fafafa' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '10px', margin: 0, fontWeight: 700 }}>
                <FileText size={20} color="var(--primary-btn)" /> Content Source
              </h3>
            </div>
            <div style={{ padding: '24px', maxHeight: '400px', overflowY: 'auto' }}>
               <div style={{
                  fontSize: '0.85rem',
                  lineHeight: '1.6',
                  color: '#475569',
                  whiteSpace: 'pre-wrap',
                  fontFamily: '"SF Mono", "Fira Code", monospace',
                  background: '#f8fafc',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)'
               }}>
                  {actual_syllabus_text || "No text provided."}
               </div>
            </div>
        </div>
        
        {/* Missing Topics List */}
        <div className="white-panel" style={{ padding: '0', overflow: 'hidden', height: '100%', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
           <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', background: '#fafafa' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '10px', margin: 0, fontWeight: 700 }}>
                <AlertTriangle size={20} color="var(--severity-high)" /> Actionable Gaps
              </h3>
           </div>
           <div style={{ padding: '24px', maxHeight: '400px', overflowY: 'auto' }}>
            {missing_topics?.length === 0 ? (
               <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--severity-low)' }}>
                 <ShieldCheck size={48} style={{ margin: '0 auto 16px', opacity: 0.8 }} />
                 <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Perfect Coverage!</p>
               </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {missing_topics.map((item, idx) => {
                  const severityColor = item.severity === 'High' ? '#ef4444' : item.severity === 'Medium' ? '#f59e0b' : '#10b981';
                  const severityBg = item.severity === 'High' ? '#fee2e2' : item.severity === 'Medium' ? '#fef3c7' : '#d1fae5';
                  
                  return (
                    <div key={idx} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      background: '#ffffff',
                      border: '1px solid var(--border-color)',
                      borderLeft: `4px solid ${severityColor}`,
                      borderRadius: '12px',
                      padding: '16px',
                      transition: 'transform 0.2s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.topic}</span>
                      </div>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        padding: '4px 10px', 
                        borderRadius: '100px', 
                        textTransform: 'uppercase', 
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        color: severityColor,
                        background: severityBg
                      }}>
                        {item.severity}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
           </div>
        </div>

        {/* Found Modules */}
        <div className="white-panel" style={{ padding: '0', overflow: 'hidden', height: '100%', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', background: '#fafafa' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', margin: 0, fontWeight: 700 }}>
                <CheckSquare size={20} color="#10b981" /> Found Modules
              </h3>
            </div>
            
            <div style={{ padding: '24px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {covered_topics?.length === 0 ? (
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', width: '100%', textAlign: 'center', padding: '20px' }}>No standards matched.</p>
              ) : (
                covered_topics.map((topic, idx) => (
                  <span key={idx} style={{ 
                    fontSize: '0.85rem', 
                    padding: '8px 16px', 
                    background: '#f8fafc', 
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-main)',
                    borderRadius: '100px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ color: '#10b981' }}>✓</span> {topic}
                  </span>
                ))
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
