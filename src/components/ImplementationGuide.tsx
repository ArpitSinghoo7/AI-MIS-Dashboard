import React from 'react';
import { Database, FileSpreadsheet, GitPullRequest, ArrowRight, Layers, Sparkles, Mail, CheckCircle } from 'lucide-react';

const ImplementationGuide: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 py-8">
      {/* Introduction Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-xl">
        <h2 className="text-3xl font-extrabold text-white mb-4 flex items-center gap-2">
          <Layers className="text-emerald-500 h-8 w-8" /> Full Project Architecture
        </h2>
        <p className="text-slate-300 max-w-4xl leading-relaxed text-lg mb-8">
          An end-to-end Management Information System (MIS) reporting workflow. This project demonstrates 
          how to automate data extraction, perform robust ETL cleaning, persist calculated KPIs to a SQL data warehouse, and generate strategic executive reports through AI.
        </p>

        {/* Visual Architecture Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center bg-slate-950 p-6 rounded-xl border border-slate-800">
          <div className="flex flex-col items-center p-4 bg-slate-900 border border-slate-700 rounded-lg text-center relative shadow">
            <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full mb-3">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <p className="font-semibold text-white text-sm">Data Ingestion</p>
            <p className="text-xs text-slate-400 mt-1">Raw CSV/Excel Sales logs, corrupted inputs</p>
          </div>

          <div className="flex justify-center text-slate-600">
            <ArrowRight className="h-6 w-6 hidden md:block" />
          </div>

          <div className="flex flex-col items-center p-4 bg-slate-900 border border-slate-700 rounded-lg text-center shadow">
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-full mb-3">
              <GitPullRequest className="h-6 w-6" />
            </div>
            <p className="font-semibold text-white text-sm">Python ETL</p>
            <p className="text-xs text-slate-400 mt-1">Data Cleaning, KPI Math, Pandas pipelines</p>
          </div>

          <div className="flex justify-center text-slate-600">
            <ArrowRight className="h-6 w-6 hidden md:block" />
          </div>

          <div className="flex flex-col items-center p-4 bg-slate-900 border border-slate-700 rounded-lg text-center shadow">
            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-full mb-3">
              <Database className="h-6 w-6" />
            </div>
            <p className="font-semibold text-white text-sm">Data Warehouse</p>
            <p className="text-xs text-slate-400 mt-1">PostgreSQL Star Schema, KPI Fact Views</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mt-4 justify-center items-center">
          <div className="px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> AI Insights Generation
          </div>
          <div className="px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" /> Scheduled Email MIS Delivery
          </div>
        </div>
      </div>

      {/* Step-by-Step Implementation Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <CheckCircle className="text-emerald-500 h-5 w-5" /> 1. Data Ingestion & Extraction
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            The reporting cycle starts by pulling raw data from enterprise systems (like SAP or Oracle). 
            This often yields noisy data with missing categories, formatting errors, or negative unit entries.
          </p>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <p className="text-xs text-emerald-400 font-mono">Input: \`raw_sales_data.csv\`</p>
            <p className="text-xs text-slate-500 font-mono mt-2">Outputs missing region codes, unapplied discount rates, and corrupt product keys.</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <CheckCircle className="text-emerald-500 h-5 w-5" /> 2. Data Cleaning with Python
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            A Pandas-based Python ETL pipeline automatically loads files, imputes critical missing keys, drops 
            unrecoverable rows, and calculates Gross vs. Net Revenues.
          </p>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <p className="text-xs text-indigo-400 font-mono">Libraries: Pandas, NumPy, OS</p>
            <p className="text-xs text-slate-500 font-mono mt-2">Guarantees data sanity for BI modeling and removes manual Excel workflows.</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <CheckCircle className="text-emerald-500 h-5 w-5" /> 3. Relational Storage & SQL Data Warehouse
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Data is loaded into a PostgreSQL database using a Star Schema architecture. Dimension tables host static properties, 
            while the Fact table holds transactional telemetry.
          </p>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <p className="text-xs text-purple-400 font-mono">Star Schema: dim_product, dim_customer, fact_sales</p>
            <p className="text-xs text-slate-500 font-mono mt-2">Enables lighting fast aggregations via aggregated indexing.</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
            <CheckCircle className="text-emerald-500 h-5 w-5" /> 4. Connecting Power BI / Tableau
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Directly connect your BI software to the PostgreSQL Data Warehouse using DirectQuery. Set up standard DAX measures for core business KPIs.
          </p>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <p className="text-xs text-amber-400 font-mono">Power BI DAX: Total Revenue = SUM(fact_sales[revenue])</p>
            <p className="text-xs text-slate-500 font-mono mt-2">Allows stakeholder drill-downs without running SQL queries directly.</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-300">
        <h3 className="text-xl font-bold text-white mb-4">Real-World Use Cases</h3>
        <ul className="list-disc pl-6 space-y-2 text-sm text-slate-400">
          <li><strong className="text-white">Retail Finance:</strong> Automatically compute margins, detect store shrinkage, and email daily sales reports to regional directors.</li>
          <li><strong className="text-white">Tech Subscriptions:</strong> Formulate Monthly Recurring Revenue (MRR) and Churn tracking pipelines based on backend app logs.</li>
          <li><strong className="text-white">Operations:</strong> Track supply chain efficiency, spot logistics bottlenecks with AI, and alert floor supervisors proactively.</li>
        </ul>
      </div>
    </div>
  );
};

export default ImplementationGuide;
