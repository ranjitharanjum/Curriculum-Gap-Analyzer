import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { BookOpen, FileText, UploadCloud } from 'lucide-react';

const AnalyzerForm = ({ onAnalysisComplete }) => {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [textInput, setTextInput] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/subjects')
      .then(res => setSubjects(res.data))
      .catch(err => console.error("Error fetching subjects", err));
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === 'text/plain') {
      setFile(selected);
      setTextInput('');
      setError('');
    } else {
      setError('Please upload a pure .txt file.');
      setFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedSubject) return setError('Please select a curriculum standard.');
    if (!textInput && !file) return setError('Input syllabus text or upload a .txt file.');

    setLoading(true);

    try {
      let response;
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('subjectId', selectedSubject);
        response = await axios.post('http://localhost:5000/api/analyze/file', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        response = await axios.post('http://localhost:5000/api/analyze/text', {
          text: textInput,
          subjectId: selectedSubject
        });
      }

      if (response.data) {
        onAnalysisComplete(response.data);
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.error || 'Analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      {error && (
        <div style={{ color: 'var(--severity-high)', background: '#fee2e2', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center', fontSize: '0.9rem', fontWeight: 500 }}>
          {error}
        </div>
      )}
      
      <form 
        onSubmit={handleSubmit} 
        className="white-panel" 
        style={{ 
          display: 'flex', 
          alignItems: 'flex-end', 
          gap: '24px', 
          width: '100%', 
          flexWrap: 'wrap',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(79, 70, 229, 0.1)',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)'
        }}
      >
        
        {/* Input 1: Curriculum Standard */}
        <div style={{ flex: '1 1 300px' }}>
          <label className="input-label" style={{ marginBottom: '12px' }}>SELECT CURRICULUM STANDARD</label>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-btn)', opacity: 0.7 }}>
              <BookOpen size={20} />
            </div>
            <select 
              className="form-control"
              value={selectedSubject} 
              onChange={e => setSelectedSubject(e.target.value)}
              style={{ 
                paddingLeft: '48px', 
                height: '56px',
                fontSize: '1rem',
                border: '1px solid #e2e8f0',
                color: selectedSubject ? 'var(--text-main)' : 'var(--text-muted)' 
              }}
            >
              <option value="" disabled>Choose a technical domain...</option>
              {subjects.map(sub => (
                <option key={sub._id} value={sub._id}>{sub.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Input 2: Syllabus Input */}
        <div style={{ flex: '1 1 300px' }}>
          <label className="input-label" style={{ marginBottom: '12px' }}>SYLLABUS CONTENT (.TXT)</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <div style={{ position: 'absolute', left: '16px', color: 'var(--primary-btn)', opacity: 0.7 }}>
              <FileText size={20} />
            </div>
            <input 
              type="text"
              className="form-control"
              placeholder="Paste content or upload text file..."
              value={file ? file.name : textInput}
              onChange={e => { if(!file) setTextInput(e.target.value); }}
              spellCheck={false}
              disabled={!!file}
              style={{ 
                paddingLeft: '48px', 
                paddingRight: '60px', 
                height: '56px',
                fontSize: '1rem',
                border: '1px solid #e2e8f0',
                color: file || textInput ? 'var(--text-main)' : 'var(--text-muted)',
                background: file ? '#f0fdf4' : 'white'
              }}
            />
            {file && (
               <button 
                type="button" 
                onClick={() => setFile(null)} 
                style={{ 
                  position: 'absolute', 
                  right: '48px', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer', 
                  color: '#ef4444', 
                  fontWeight: 900,
                  padding: '4px'
                }}
               >
                &times;
               </button>
            )}
            <button 
                type="button" 
                onClick={() => fileInputRef.current?.click()}
                style={{ 
                  position: 'absolute', 
                  right: '12px', 
                  background: '#f1f5f9', 
                  border: 'none', 
                  borderRadius: '8px',
                  cursor: 'pointer', 
                  color: 'var(--primary-btn)', 
                  display: 'flex', 
                  padding: '8px',
                  transition: 'background 0.2s'
                }}
                title="Upload .txt File"
                onMouseEnter={e => e.currentTarget.style.background = '#e2e8f0'}
                onMouseLeave={e => e.currentTarget.style.background = '#f1f5f9'}
            >
              <UploadCloud size={20} />
            </button>
            <input 
              type="file" 
              accept=".txt" 
              onChange={handleFileChange}
              ref={fileInputRef}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div style={{ width: '100%', marginTop: '8px' }}>
          <button 
            type="submit" 
            disabled={loading} 
            className="btn-primary" 
            style={{ 
              width: '100%', 
              height: '56px',
              fontSize: '1.1rem',
              letterSpacing: '0.02em',
              boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.4)'
            }}
          >
            {loading ? 'Analyzing Curriculum...' : 'Run Gap Analysis'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnalyzerForm;
