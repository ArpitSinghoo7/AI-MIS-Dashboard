import React, { useState } from 'react';
import { MOCK_SCRIPTS } from '../data/mockData';
import { FolderTree, FileText, Briefcase, HelpCircle, Check, Copy } from 'lucide-react';

const CareerKit: React.FC = () => {
  const [copiedReadme, setCopiedReadme] = useState<boolean>(false);

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(MOCK_SCRIPTS.readmeMd);
    setCopiedReadme(true);
    setTimeout(() => setCopiedReadme(false), 2000);
  };

  const resumePoints = [
    "Developed an automated MIS reporting pipeline that ingests raw Excel/CSV data, reduces data noise by 15%, and loads curated KPIs into a PostgreSQL Star Schema warehouse.",
    "Integrated OpenAI API models to synthesize executive summaries and variance analyses from structured tabular data, decreasing manual analyst report generation times by 80%.",
    "Engineered Power BI dashboards with complex DAX measures and DirectQuery data connectivity, allowing seamless tracking of corporate financial metrics across 5 distinct geographic regions.",
  ];

  const interviewQA = [
    {
      q: "How did you handle missing values or corrupt inputs during data cleaning?",
      a: "I used Python's Pandas library to perform vectorized operations. Critical dimension fields like 'Region' that couldn't be accurately imputed were dropped. For non-critical missing dimensions like 'Product Category', I applied imputation using categorical defaults (e.g., 'General')."
    },
    {
      q: "Why did you choose a Star Schema database architecture for the SQL backend?",
      a: "A Star Schema provides the most efficient read-performance for analytical dashboards. Fact tables hold the core numerical transactions while dimension tables like 'dim_product' store descriptive attributes. This reduces redundant data and significantly simplifies complex SQL JOIN aggregations."
    },
    {
      q: "How exactly did you leverage AI in this MIS project?",
      a: "I created an automation script in Python that triggers post-ETL processing. It summarizes regional performance into a text-matrix and passes it as context into an AI LLM, prompting it to deliver actionable recommendations and spot anomalies that a human analyst might miss."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* GitHub Repository Structure */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <FolderTree className="text-emerald-500 h-5 w-5" /> 1. GitHub-Ready Project Structure
        </h3>
        <p className="text-sm text-slate-400 mb-4">
          Organize your repository exactly like this to impress technical recruiters on GitHub.
        </p>

        <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
          <p className="text-emerald-400">├── 📁 data/</p>
          <p className="text-slate-500">│   ├── raw_sales_data.csv</p>
          <p className="text-slate-500">│   └── cleaned_sales_data.csv</p>
          <p className="text-emerald-400">├── 📁 etl/</p>
          <p className="text-slate-500">│   └── clean_data.py</p>
          <p className="text-emerald-400">├── 📁 database/</p>
          <p className="text-slate-500">│   └── store_data.sql</p>
          <p className="text-emerald-400">├── 📁 dashboard/</p>
          <p className="text-slate-500">│   └── power_bi_template.pbix</p>
          <p className="text-emerald-400">├── 📁 automation/</p>
          <p className="text-slate-500">│   └── generate_report.py</p>
          <p className="text-white">├── 📄 README.md</p>
          <p className="text-white">└── 📄 requirements.txt</p>
        </div>
      </div>

      {/* README Exporter */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="text-emerald-500 h-5 w-5" /> 2. Generate README.md Content
          </h3>
          <button
            onClick={handleCopyReadme}
            className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-white rounded-md border border-slate-700 font-medium transition-colors"
          >
            {copiedReadme ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy README</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 font-mono text-xs text-slate-400 whitespace-pre-wrap max-h-60 overflow-y-auto">
          {MOCK_SCRIPTS.readmeMd}
        </div>
      </div>

      {/* Resume Booster */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Briefcase className="text-emerald-500 h-5 w-5" /> 3. High-Impact Resume Bullet Points
        </h3>
        <p className="text-sm text-slate-400 mb-4">
          Copy and paste these bullet points directly into your professional resume under 'Projects' or 'Experience'.
        </p>

        <div className="space-y-3">
          {resumePoints.map((point, i) => (
            <div key={i} className="bg-slate-950 p-4 rounded-lg border border-slate-800 border-l-4 border-l-emerald-500 text-sm text-slate-300 leading-relaxed">
              "{point}"
            </div>
          ))}
        </div>
      </div>

      {/* Interview Prep Q&A */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <HelpCircle className="text-emerald-500 h-5 w-5" /> 4. Mock Interview Preparation (Q&A)
        </h3>

        <div className="space-y-6">
          {interviewQA.map((item, i) => (
            <div key={i} className="space-y-2 border-b border-slate-800/60 pb-4 last:border-0 last:pb-0">
              <p className="text-sm font-bold text-emerald-400 font-mono flex gap-1">
                <span>Q:</span> <span>{item.q}</span>
              </p>
              <p className="text-slate-300 text-sm pl-4 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareerKit;
