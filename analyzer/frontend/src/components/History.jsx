import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, Trash2, Eye, Calendar, BarChart3, AlertCircle } from 'lucide-react';

const History = ({ onViewDetail }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await axios.get('http://localhost:5000/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error('Error fetching history', err);
      if (!err.response) {
        setError('Network Error: Could not connect to the analysis server. Please ensure the backend is running.');
      } else {
        setError(`Server Error: ${err.response.data?.error || 'Failed to load history.'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this analysis?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/history/${id}`);
      setHistory(history.filter(item => item._id !== id));
    } catch (err) {
      alert('Failed to delete.');
    }
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <p style={{ color: 'var(--text-muted)' }}>Loading history...</p>
    </div>
  );

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '4px' }}>Analysis History</h2>
          <p style={{ color: 'var(--text-muted)' }}>Review and manage your previous curriculum gap reports.</p>
        </div>
        <button onClick={fetchHistory} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={16} /> Refresh
        </button>
      </div>

      {error && (
        <div style={{ color: 'var(--severity-high)', background: '#fee2e2', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {history.length === 0 ? (
        <div className="white-panel" style={{ textAlign: 'center', padding: '80px 20px' }}>
          <Clock size={48} style={{ color: '#cbd5e1', marginBottom: '16px' }} />
          <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>No History Found</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto' }}>You haven't performed any curriculum analyses yet. Run an analysis to see it here.</p>
        </div>
      ) : (
        <div className="history-grid">
          {history.map((item) => (
            <div key={item._id} className="history-card">
              <div className="history-info">
                <div className="history-subject">{item.subjectName}</div>
                <div className="history-date" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              <div className="history-stats">
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Completeness</span>
                    <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{item.completeness}%</span>
                  </div>
                  <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${item.completeness}%`, 
                        background: item.completeness >= 80 ? 'var(--severity-low)' : item.completeness >= 50 ? 'var(--severity-med)' : 'var(--severity-high)',
                        borderRadius: '10px'
                      }} 
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <span className={`badge ${item.severity_summary?.High > 0 ? 'badge-danger' : 'badge-success'}`}>
                  {item.severity_summary?.High || 0} Critical
                </span>
                <span className="badge" style={{ background: '#f1f5f9', color: '#475569' }}>
                   {item.covered_topics?.length || 0} Found
                </span>
              </div>

              <div className="history-actions">
                <button 
                  onClick={() => onViewDetail(item)} 
                  className="btn-primary" 
                  style={{ flex: 1, padding: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <Eye size={16} /> View Detail
                </button>
                <button 
                  onClick={(e) => handleDelete(e, item._id)} 
                  className="btn-secondary" 
                  style={{ padding: '10px', color: '#ef4444' }}
                  title="Delete Analysis"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
