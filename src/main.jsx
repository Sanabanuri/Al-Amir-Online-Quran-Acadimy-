import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '3rem 1.5rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          <h2 style={{ color: '#0F4328', marginBottom: '1rem' }}>Al-Amir Online Quran Academy</h2>
          <p style={{ color: '#555', marginBottom: '1.5rem' }}>An unexpected error occurred while rendering the page.</p>
          <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '6px', display: 'inline-block', textAlign: 'left', maxWidth: '90%', overflowX: 'auto', color: '#c00' }}>
            {this.state.error ? this.state.error.message : 'Unknown error'}
          </pre>
          <div style={{ marginTop: '1.5rem' }}>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: '0.75rem 1.5rem', cursor: 'pointer', backgroundColor: '#0F4328', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 600 }}
            >
              Refresh Website
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
