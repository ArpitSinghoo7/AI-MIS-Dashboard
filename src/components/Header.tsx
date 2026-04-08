import React from 'react';
import { BrainCircuit, LineChart, Code2, BookOpen, GraduationCap } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'guide', name: 'Implementation Guide', icon: BookOpen },
    { id: 'sandbox', name: 'Interactive Sandbox', icon: LineChart },
    { id: 'code', name: 'Code Repository', icon: Code2 },
    { id: 'career', name: 'Career Kit (Resume & Interview)', icon: GraduationCap },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500 text-slate-950 p-2 rounded-lg flex items-center justify-center font-bold">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                AI MIS <span className="text-emerald-400 text-xs px-2 py-0.5 rounded bg-slate-800 border border-slate-700">End-to-End</span>
              </h1>
              <p className="text-xs text-slate-400">Powered by Python, SQL & AI Insights</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Senior Analyst Hub</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
