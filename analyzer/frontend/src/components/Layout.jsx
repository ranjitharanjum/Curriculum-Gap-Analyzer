import React from 'react';
import { Network, Sun } from 'lucide-react';

const Layout = ({ children, currentPage, onPageChange }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '0 20px' }}>
      <header style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '24px 0',
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          borderBottom: '1px solid rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => onPageChange('analyzer')}>
            <div style={{ background: 'var(--primary-btn)', padding: '6px', borderRadius: '8px', display: 'flex', color: 'white' }}>
              <Network size={20} />
            </div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#1e3a8a', letterSpacing: '-0.02em' }}>TechGap</h1>
          </div>
          
          <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div 
              className={`nav-link ${currentPage === 'analyzer' ? 'active' : ''}`}
              onClick={() => onPageChange('analyzer')}
            >
              Analyzer
            </div>
            <div 
              className={`nav-link ${currentPage === 'history' ? 'active' : ''}`}
              onClick={() => onPageChange('history')}
            >
              History
            </div>
          </nav>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
           <div style={{ 
               background: '#f1f5f9', 
               padding: '6px', 
               borderRadius: '100px', 
               display: 'flex', 
               alignItems: 'center',
               border: '1px solid #e2e8f0',
               cursor: 'pointer'
            }}>
             <div style={{ background: 'white', padding: '4px', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', color: '#f59e0b' }}>
               <Sun size={16} />
             </div>
             <div style={{ width: '24px' }}></div>
           </div>
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '1000px', margin: '40px auto' }}>
        {children}
      </main>
      
      <footer style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        &copy; 2026 Evalrey. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
