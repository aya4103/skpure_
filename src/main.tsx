import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Error renderitzant SKpure:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center text-slate-900">
          <h1 className="text-2xl font-bold text-[#074F57] mb-2">SKpure</h1>
          <p className="text-sm text-slate-600 mb-4">
            S&apos;ha produït un error carregant la pàgina. Si us plau, torna a carregar-la.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="px-5 py-2.5 rounded-xl bg-[#074F57] text-white text-sm font-semibold cursor-pointer"
          >
            Recarregar web
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
