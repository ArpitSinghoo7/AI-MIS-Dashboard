import { useState } from 'react';
import Header from './components/Header';
import ImplementationGuide from './components/ImplementationGuide';
import InteractiveSandbox from './components/InteractiveSandbox';
import CodeRepository from './components/CodeRepository';
import CareerKit from './components/CareerKit';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('guide');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Background radial gradient decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.04),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(79,70,229,0.04),transparent_40%)] pointer-events-none" />

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="pb-16 relative z-10">
        {activeTab === 'guide' && <ImplementationGuide />}
        {activeTab === 'sandbox' && <InteractiveSandbox />}
        {activeTab === 'code' && <CodeRepository />}
        {activeTab === 'career' && <CareerKit />}
      </main>

      {/* Corporate Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 AI MIS Analytics Hub. Designed for Senior Analyst Portfolios.</p>
          <p className="font-mono text-emerald-500/80">Tech Stack: Python (Pandas) + SQL + Power BI + AI Insights</p>
        </div>
      </footer>
    </div>
  );
}
