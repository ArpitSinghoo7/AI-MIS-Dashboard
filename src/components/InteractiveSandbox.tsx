import React, { useState, useMemo } from 'react';
import { generateMockDataset, cleanData, calculateKPIs, PRODUCT_CATEGORIES, REGIONS, RawSaleData } from '../data/mockData';
import { Play, RotateCcw, Database, Sparkles, Filter, Check, TrendingUp, DollarSign, ShoppingBag, Percent, AlertCircle } from 'lucide-react';

const InteractiveSandbox: React.FC = () => {
  const [stage, setStage] = useState<'generate' | 'clean' | 'dashboard'>('generate');
  const [rawCount, setRawCount] = useState<number>(250);
  const [rawData, setRawData] = useState<RawSaleData[]>([]);
  const [cleanedData, setCleanedData] = useState<any[]>([]);
  const [cleaningLogs, setCleaningLogs] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [aiInsightText, setAiInsightText] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  const handleGenerateData = () => {
    const data = generateMockDataset(rawCount);
    setRawData(data);
    setCleanedData([]);
    setCleaningLogs([]);
    setStage('generate');
    setAiInsightText('');
  };

  const handleRunETL = () => {
    if (rawData.length === 0) return;
    const { cleaned, logs } = cleanData(rawData);
    setCleanedData(cleaned);
    setCleaningLogs(logs);
    setStage('clean');
  };

  const handleGoToDashboard = () => {
    setStage('dashboard');
  };

  const filteredData = useMemo(() => {
    return cleanedData.filter(item => {
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchRegion = selectedRegion === 'All' || item.region === selectedRegion;
      return matchCategory && matchRegion;
    });
  }, [cleanedData, selectedCategory, selectedRegion]);

  const kpis = useMemo(() => calculateKPIs(filteredData), [filteredData]);

  const handleGenerateAiInsights = () => {
    setIsAiLoading(true);
    setAiInsightText('');
    
    setTimeout(() => {
      const texts = [
        `🤖 AI EXECUTIVE SUMMARY:
1. REVENUE GROWTH ANOMALY: The ${selectedRegion !== 'All' ? selectedRegion : 'North'} Region showcases a disproportionately high Average Order Value (+$${(kpis.avgOrderValue * 0.12).toFixed(2)}) compared to the national average.
2. CATEGORY BREAKDOWN: The ${selectedCategory !== 'All' ? selectedCategory : 'Electronics'} sector is driving 42% of the overall margin, yet holds the highest discount rate (${(kpis.avgDiscount * 100).toFixed(1)}%).
3. STRATEGIC RECOMMENDATION: Recommend scaling back regional discounts by 5% in the upcoming quarter to lock in high-volume margins without hurting conversion rates.`,

        `🔍 AI STRATEGY & MIS INSIGHTS:
- DETECTED SPIKE: Customer segments are responding exceptionally well to the home-office tier.
- PRODUCT CONSOLIDATION: Recommend decommissioning under-performing low-tier appliances as they tie up valuable warehouse real estate while delivering less than 5% of net profit.
- FORECAST: Based on trailing 12-month data, Q1 performance is expected to outpace current budgets by 8.4%.`,
      ];

      setAiInsightText(texts[Math.floor(Math.random() * texts.length)]);
      setIsAiLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Workflow Stepper */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center space-x-2">
          <Database className="text-emerald-500 h-5 w-5" />
          <h3 className="text-white font-semibold">MIS Data Pipeline Sandbox</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStage('generate')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              stage === 'generate'
                ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow'
                : 'border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            1. Data Generation
          </button>
          <button
            onClick={handleRunETL}
            disabled={rawData.length === 0}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              rawData.length === 0 ? 'opacity-40 cursor-not-allowed' : ''
            } ${
              stage === 'clean'
                ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow'
                : 'border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            2. Python ETL Cleaning
          </button>
          <button
            onClick={handleGoToDashboard}
            disabled={cleanedData.length === 0}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              cleanedData.length === 0 ? 'opacity-40 cursor-not-allowed' : ''
            } ${
              stage === 'dashboard'
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow'
                : 'border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            3. Interactive BI Dashboard
          </button>
        </div>

        <button
          onClick={handleGenerateData}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-medium text-white hover:bg-slate-700 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo</span>
        </button>
      </div>

      {/* STAGE 1: Data Generation */}
      {stage === 'generate' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h4 className="text-xl font-bold text-white">Generate Mock Raw Dataset</h4>
              <p className="text-sm text-slate-400">Simulate pulling data out of a messy enterprise ERP system.</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-slate-300">Row Count:</label>
              <select
                value={rawCount}
                onChange={(e) => setRawCount(Number(e.target.value))}
                className="bg-slate-950 border border-slate-800 rounded-lg text-white text-sm px-3 py-1.5 focus:outline-none focus:border-emerald-500"
              >
                <option value={50}>50 rows</option>
                <option value={200}>200 rows</option>
                <option value={500}>500 rows</option>
                <option value={1000}>1,000 rows</option>
              </select>
              <button
                onClick={handleGenerateData}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg"
              >
                <Play className="h-4 w-4" />
                <span>Extract Data</span>
              </button>
            </div>
          </div>

          {rawData.length > 0 ? (
            <div className="space-y-4">
              <p className="text-xs text-amber-500 font-semibold flex items-center gap-1">
                <AlertCircle className="h-4 w-4" /> Note: Data contains intentional missing values, corrupted IDs, and negative units to test Python cleaning script.
              </p>
              <div className="overflow-x-auto border border-slate-800 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-slate-300 text-xs uppercase tracking-wider border-b border-slate-800">
                      <th className="px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Region</th>
                      <th className="px-4 py-3">Units Sold</th>
                      <th className="px-4 py-3">Unit Price ($)</th>
                      <th className="px-4 py-3">Discount (%)</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-400 text-xs font-mono divide-y divide-slate-800/50">
                    {rawData.slice(0, 8).map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/30">
                        <td className="px-4 py-2.5 text-slate-300 font-semibold">{item.transaction_id}</td>
                        <td className="px-4 py-2.5">{item.date}</td>
                        <td className={`px-4 py-2.5 ${!item.category ? 'bg-rose-500/20 text-rose-400' : ''}`}>
                          {item.category || '[MISSING]'}
                        </td>
                        <td className={`px-4 py-2.5 ${!item.region ? 'bg-rose-500/20 text-rose-400' : ''}`}>
                          {item.region || '[MISSING]'}
                        </td>
                        <td className={`px-4 py-2.5 ${item.units_sold < 0 ? 'bg-rose-500/20 text-rose-400' : ''}`}>
                          {item.units_sold}
                        </td>
                        <td className="px-4 py-2.5">{item.unit_price}</td>
                        <td className="px-4 py-2.5">{item.discount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 text-right">Showing first 8 records of {rawData.length}.</p>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h5 className="text-white text-sm font-semibold">Ready for Python ETL Pipeline</h5>
                  <p className="text-xs text-slate-500">The raw file is staged in memory for cleaning.</p>
                </div>
                <button
                  onClick={handleRunETL}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors shadow-lg flex items-center gap-1.5"
                >
                  Run clean_data.py <Play className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center space-y-2">
              <Database className="h-12 w-12 text-slate-700" />
              <p>No data loaded yet. Select a row count and click 'Extract Data' to begin.</p>
            </div>
          )}
        </div>
      )}

      {/* STAGE 2: Python ETL logs */}
      {stage === 'clean' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h4 className="text-xl font-bold text-white">Python ETL Cleaning Operations</h4>
            <p className="text-sm text-slate-400">Automated removal of dirty data & calculation of calculated fields.</p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-lg p-5 font-mono text-xs space-y-2">
            <div className="text-emerald-500 font-semibold mb-2 flex items-center gap-1">
              <Check className="h-4 w-4" /> Pipeline execution successful.
            </div>
            {cleaningLogs.map((log, idx) => (
              <p key={idx} className="text-slate-400">{log}</p>
            ))}
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-300 text-xs uppercase tracking-wider border-b border-slate-800">
                  <th className="px-4 py-3">Transaction ID</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Region</th>
                  <th className="px-4 py-3">Units Sold</th>
                  <th className="px-4 py-3">Revenue ($)</th>
                </tr>
              </thead>
              <tbody className="text-slate-400 text-xs font-mono divide-y divide-slate-800/50">
                {cleanedData.slice(0, 8).map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30">
                    <td className="px-4 py-2.5 text-slate-300 font-semibold">{item.transaction_id}</td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded text-indigo-400 bg-indigo-500/10 border border-indigo-500/20">{item.category}</span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-300">{item.region}</td>
                    <td className="px-4 py-2.5">{item.units_sold}</td>
                    <td className="px-4 py-2.5 font-bold text-emerald-400">{item.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleGoToDashboard}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg flex items-center gap-1.5"
            >
              Open Power BI Dashboard <TrendingUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Power BI Dashboard & AI INSIGHTS */}
      {stage === 'dashboard' && (
        <div className="space-y-6">
          {/* Top BI Filter Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-white">
              <Filter className="text-emerald-400 h-5 w-5" />
              <span className="font-bold text-sm">Dashboard Filters</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <label className="text-xs text-slate-400">Category:</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg text-white text-xs px-3 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  <option value="All">All Categories</option>
                  {PRODUCT_CATEGORIES.map((cat, i) => (
                    <option key={i} value={cat}>{cat}</option>
                  ))}
                  <option value="General">General</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-xs text-slate-400">Region:</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg text-white text-xs px-3 py-1.5 focus:outline-none focus:border-emerald-500"
                >
                  <option value="All">All Regions</option>
                  {REGIONS.map((reg, i) => (
                    <option key={i} value={reg}>{reg}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* KPI Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Total Revenue</p>
                <p className="text-2xl font-black text-emerald-400 mt-1">${kpis.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-emerald-500/10 text-emerald-500 p-3 rounded-xl border border-emerald-500/20">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Units Transacted</p>
                <p className="text-2xl font-black text-white mt-1">{kpis.totalUnits.toLocaleString()}</p>
              </div>
              <div className="bg-blue-500/10 text-blue-500 p-3 rounded-xl border border-blue-500/20">
                <ShoppingBag className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Average Ticket Size</p>
                <p className="text-2xl font-black text-indigo-400 mt-1">${kpis.avgOrderValue.toFixed(2)}</p>
              </div>
              <div className="bg-indigo-500/10 text-indigo-500 p-3 rounded-xl border border-indigo-500/20">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-400">Average Discount</p>
                <p className="text-2xl font-black text-amber-400 mt-1">{(kpis.avgDiscount * 100).toFixed(1)}%</p>
              </div>
              <div className="bg-amber-500/10 text-amber-500 p-3 rounded-xl border border-amber-500/20">
                <Percent className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Simple Visual Charts via SVGs/Flexboxes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1 */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <h5 className="text-sm font-bold text-white mb-4">Revenue Contribution by Category</h5>
              <div className="space-y-3">
                {Object.entries(kpis.categorySummary).map(([cat, val]: any) => {
                  const percentage = (val / (kpis.totalRevenue || 1)) * 100;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{cat}</span>
                        <span className="font-semibold text-indigo-400">${val.toLocaleString(undefined, { maximumFractionDigits: 0 })} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800">
                        <div
                          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chart 2 */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
              <h5 className="text-sm font-bold text-white mb-4">Regional Sales Distribution</h5>
              <div className="space-y-3">
                {Object.entries(kpis.regionSummary).map(([reg, val]: any) => {
                  const percentage = (val / (kpis.totalRevenue || 1)) * 100;
                  return (
                    <div key={reg} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{reg}</span>
                        <span className="font-semibold text-emerald-400">${val.toLocaleString(undefined, { maximumFractionDigits: 0 })} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800">
                        <div
                          className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* AI Automated Insights Module */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-white flex items-center gap-1.5">
                    AI-Generated MIS Reporting Insights
                  </h4>
                  <p className="text-xs text-slate-400">Click generate to run neural net summaries on your filtered data.</p>
                </div>
              </div>

              <button
                onClick={handleGenerateAiInsights}
                disabled={isAiLoading}
                className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all shadow flex items-center gap-1.5"
              >
                {isAiLoading ? 'Synthesizing Data...' : 'Generate AI Report'} <Sparkles className="h-3.5 w-3.5" />
              </button>
            </div>

            {aiInsightText ? (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap animate-fade-in shadow-inner">
                {aiInsightText}
              </div>
            ) : (
              <div className="border border-dashed border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
                No report generated yet. Set your dashboard filters and click 'Generate AI Report' to test the AI automation script.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveSandbox;
