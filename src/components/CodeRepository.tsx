import React, { useState } from 'react';
import { MOCK_SCRIPTS } from '../data/mockData';
import { Check, Copy, Code2, Terminal, Database, Send } from 'lucide-react';

const CodeRepository: React.FC = () => {
  const [activeScript, setActiveScript] = useState<'pythonCleaning' | 'sqlWarehouse' | 'pythonReport'>('pythonCleaning');
  const [copied, setCopied] = useState<boolean>(false);

  const scriptDetails = {
    pythonCleaning: {
      title: 'etl/clean_data.py',
      lang: 'Python',
      icon: Terminal,
      desc: 'Cleans dataset, imputes missing categories, handles negative quantities, and processes financial calculations.',
    },
    sqlWarehouse: {
      title: 'database/store_data.sql',
      lang: 'SQL',
      icon: Database,
      desc: 'Sets up PostgreSQL Star Schema tables (Fact & Dimensions) and provides daily KPI aggregate views.',
    },
    pythonReport: {
      title: 'automation/generate_report.py',
      lang: 'Python + AI',
      icon: Send,
      desc: 'Groups dataset KPIs, sends structured reports to an AI model, and automates email dispatch to executives.',
    },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(MOCK_SCRIPTS[activeScript]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const SelectedIcon = scriptDetails[activeScript].icon;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <h2 className="text-2xl font-extrabold text-white mb-2 flex items-center gap-2">
          <Code2 className="text-emerald-500 h-6 w-6" /> Code Repository
        </h2>
        <p className="text-slate-300 text-sm max-w-3xl">
          Browse the actual production-ready codebase for this MIS reporting framework. Use these files as a baseline in your GitHub projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Selector */}
        <div className="space-y-2 lg:col-span-1">
          {Object.entries(scriptDetails).map(([key, details]) => {
            const Icon = details.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveScript(key as any)}
                className={`w-full flex flex-col items-start p-4 rounded-xl border transition-all text-left ${
                  activeScript === key
                    ? 'bg-slate-800/80 border-emerald-500/50 shadow-lg text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800/50 hover:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`h-4 w-4 ${activeScript === key ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span className="font-bold text-sm">{details.title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{details.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Code Block Viewer */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="bg-slate-950 px-5 py-3 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <SelectedIcon className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-mono font-bold text-slate-300">{scriptDetails[activeScript].title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 font-semibold text-slate-400">
                {scriptDetails[activeScript].lang}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-white rounded-md border border-slate-700 font-medium transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="flex-1 p-5 overflow-auto font-mono text-xs leading-relaxed text-slate-300 bg-slate-950/50">
            <pre className="whitespace-pre">{MOCK_SCRIPTS[activeScript]}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeRepository;
