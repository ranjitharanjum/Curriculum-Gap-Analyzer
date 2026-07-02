import React, { useState } from 'react';
import Layout from './components/Layout';
import AnalyzerForm from './components/AnalyzerForm';
import Dashboard from './components/Dashboard';
import History from './components/History';

import { BookOpen, FileText, Layout as LayoutIcon, Zap, Shield, History as HistoryIcon, ArrowRight } from 'lucide-react';

function App() {
  const [analysisResults, setAnalysisResults] = useState(null);
  const [currentPage, setCurrentPage] = useState('analyzer');

  const handleAnalysisComplete = (data) => {
    setAnalysisResults(data);
    setCurrentPage('analyzer');
  };

  const handleViewHistoryItem = (item) => {
    setAnalysisResults({
      _id: item._id,
      covered_topics: item.covered_topics,
      missing_topics: item.missing_topics,
      completeness: item.completeness,
      severity_summary: item.severity_summary,
      actual_syllabus_text: item.syllabusText
    });
    setCurrentPage('analyzer');
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {currentPage === 'analyzer' ? (
        <>
          {/* Hero Section */}
          <section className="hero-section">
            <div className="hero-glow"></div>
            <div className="hero-tag">Curriculum Intelligence</div>
            <h1 className="hero-title">
              <span className="text-gradient">Gap Analyzer</span>
            </h1>
            <p className="hero-subtitle">
              Upload your syllabus and instantly identify critical missing modules based on 
              real-time industry technical standards.
            </p>
            
            <div className="fade-in" style={{ width: '100%', maxWidth: '900px', zIndex: 10 }}>
              <AnalyzerForm onAnalysisComplete={handleAnalysisComplete} />
            </div>
          </section>

          {/* How it Works */}
          {!analysisResults && (
            <section style={{ padding: '80px 0', borderTop: '1px solid var(--border-color)' }}>
              <div className="section-label">The Process</div>
              <h2 className="section-title">How it Works</h2>
              
              <div className="steps-container">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Select Standard</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Choose from 10+ industry-verified curriculum standards.</p>
                </div>
                <div className="step-item">
                  <div className="step-number">2</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Upload Syllabus</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Paste your text or upload a document for deep analysis.</p>
                </div>
                <div className="step-item">
                  <div className="step-number">3</div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Get Insights</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Review missing modules and get an actionable roadmap.</p>
                </div>
              </div>
            </section>
          )}

          {/* Dashboard Results */}
          {analysisResults && (
            <div id="results" style={{ width: '100%', paddingBottom: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ padding: '8px', background: 'var(--primary-btn)', borderRadius: '8px', color: 'white' }}>
                   <LayoutIcon size={20} />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Analysis Dashboard</h2>
              </div>
              <Dashboard results={analysisResults} />
              
              <div style={{ marginTop: '40px', textAlign: 'center' }}>
                <button 
                  onClick={() => { setAnalysisResults(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="btn-secondary"
                  style={{ padding: '12px 24px' }}
                >
                  Analyze Another Syllabus
                </button>
              </div>
            </div>
          )}

          {/* Features Grid */}
          {!analysisResults && (
            <section style={{ padding: '80px 0', borderTop: '1px solid var(--border-color)' }}>
              <div className="section-label">Capabilities</div>
              <h2 className="section-title">Analyze with Precision</h2>
              
              <div className="feature-grid">
                <div className="card-feature">
                  <div className="feature-icon-wrapper"><Zap size={24} /></div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.25rem' }}>Instant Gaps</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    Engineered algorithms detect missing modules with high accuracy across 10 industries.
                  </p>
                </div>
                <div className="card-feature">
                  <div className="feature-icon-wrapper"><Shield size={24} /></div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.25rem' }}>Severity Scoring</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    Automatically categorizes gaps into Critical, Review, or Minor to help you prioritize.
                  </p>
                </div>
                <div className="card-feature">
                  <div className="feature-icon-wrapper"><HistoryIcon size={24} /></div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.25rem' }}>History Cloud</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    All analyses are saved securely to your local database for easy reference and tracking.
                  </p>
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        <History onViewDetail={handleViewHistoryItem} />
      )}
    </Layout>
  );
}

export default App;
