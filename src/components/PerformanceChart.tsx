import { useState } from 'react';
import { MONTHLY_PERFORMANCE } from '../data';
import { PerformanceData } from '../types';
import { HelpCircle, BarChart3, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PerformanceChartProps {
  activeTab: 'kpis' | 'sales' | 'team' | 'reports';
  ordersCount: number;
}

export default function PerformanceChart({ activeTab, ordersCount }: PerformanceChartProps) {
  const [selectedMonth, setSelectedMonth] = useState<string>('Aug');
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'year'>('week');

  // Let's find active month data for the tooltip
  const activeMonthData = MONTHLY_PERFORMANCE.find(m => m.month === (hoveredMonth || selectedMonth)) 
    || MONTHLY_PERFORMANCE[3]; // Fallback to August

  // Maximum value for bar scaling (Revenue max is 4800, let's scale to 5000)
  const maxVal = 5000;

  if (activeTab === 'kpis') {
    // KPI tab horizontal goals view
    return (
      <div className="modern-card bg-white p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm">
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-lg font-display text-slate-950">Cumplimiento de Metas por Canal</h3>
              <p className="text-xs text-slate-500 mt-0.5">Avance real comparado con el objetivo anual</p>
            </div>
            <button className="p-1.5 hover:bg-gray-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Ventas Directas */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-semibold text-xs text-slate-700">Ventas Directas</span>
                <span className="font-bold text-xs text-blue-600">88%</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full gradient-accent rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '88%' }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Canales Digitales */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-semibold text-xs text-slate-700">Canales Digitales</span>
                <span className="font-bold text-xs text-indigo-600">64%</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '64%' }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                />
              </div>
            </div>

            {/* Retención B2B */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-semibold text-xs text-slate-700">Retención B2B</span>
                <span className="font-bold text-xs text-emerald-600">95%</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-emerald-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '95%' }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                />
              </div>
            </div>

            {/* Adquisición de Leads */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-semibold text-xs text-slate-700">Adquisición de Leads</span>
                <span className="font-bold text-xs text-amber-500">42%</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-amber-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '42%' }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Statistics */}
        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-2 rounded-xl hover:bg-gray-50 transition-colors">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Meta de Ventas</p>
            <p className="font-extrabold text-lg font-display text-slate-900 mt-1">$250k</p>
          </div>
          <div className="text-center p-2 rounded-xl hover:bg-gray-50 transition-colors">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Costo Adq.</p>
            <p className="font-extrabold text-lg font-display text-slate-900 mt-1">$45.2</p>
          </div>
          <div className="text-center p-2 rounded-xl hover:bg-gray-50 transition-colors">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Conversión</p>
            <p className="font-extrabold text-lg font-display text-slate-900 mt-1">12.4%</p>
          </div>
          <div className="text-center p-2 rounded-xl hover:bg-gray-50 transition-colors">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ROI Promedio</p>
            <p className="font-extrabold text-lg font-display text-slate-900 mt-1">4.8x</p>
          </div>
        </div>
      </div>
    );
  }

  // Sales tab Performance Overview (Vertical animated chart)
  return (
    <div className="modern-card bg-white p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm relative">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="font-bold text-lg font-display text-slate-950">Performance Overview</h3>
            <p className="text-xs text-slate-500 mt-0.5">Your monthly sales summary and targets</p>
          </div>
          <div className="flex gap-1 bg-gray-50 p-1 rounded-lg border border-gray-100">
            <button 
              onClick={() => setTimeFilter('week')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${timeFilter === 'week' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-950'}`}
            >
              This Week
            </button>
            <button 
              onClick={() => setTimeFilter('month')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${timeFilter === 'month' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-950'}`}
            >
              This Month
            </button>
          </div>
        </div>

        {/* The Interactive Chart Container */}
        <div className="relative h-64 mt-12 flex items-end justify-between px-2 border-b border-gray-100 pb-2">
          
          {/* Y-Axis guide lines */}
          <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none">
            <div className="w-full border-t border-gray-100 border-dashed relative">
              <span className="absolute -top-3.5 left-0 text-[10px] font-semibold text-slate-400">40k</span>
            </div>
            <div className="w-full border-t border-gray-100 border-dashed relative">
              <span className="absolute -top-3.5 left-0 text-[10px] font-semibold text-slate-400">30k</span>
            </div>
            <div className="w-full border-t border-gray-100 border-dashed relative">
              <span className="absolute -top-3.5 left-0 text-[10px] font-semibold text-slate-400">20k</span>
            </div>
            <div className="w-full border-t border-gray-100 border-dashed relative">
              <span className="absolute -top-3.5 left-0 text-[10px] font-semibold text-slate-400">10k</span>
            </div>
            <div className="w-full relative">
              <span className="absolute -top-3.5 left-0 text-[10px] font-semibold text-slate-400">0k</span>
            </div>
          </div>

          {/* Bar rendering */}
          <div className="flex-1 ml-8 h-full flex items-end justify-around relative">
            
            {MONTHLY_PERFORMANCE.map((d) => {
              const isCurrent = d.month === selectedMonth;
              const isHovered = d.month === hoveredMonth;
              const isActive = isCurrent || isHovered;

              // Scaling heights
              const salesHeight = (d.sales / 500) * 100; // sales is up to ~440
              const revenueHeight = (d.revenue / maxVal) * 100; // revenue is up to ~4800

              return (
                <div 
                  key={d.month}
                  className="flex flex-col items-center group cursor-pointer relative z-10 w-full"
                  onClick={() => setSelectedMonth(d.month)}
                  onMouseEnter={() => setHoveredMonth(d.month)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  
                  {/* Outer columns box for spacing and group hover background effect */}
                  <div className="absolute inset-x-1 -top-4 bottom-0 bg-slate-50/0 group-hover:bg-slate-50/50 rounded-xl transition-colors duration-200 pointer-events-none" />

                  {/* Bars container */}
                  <div className="flex items-end gap-1 h-48 mb-2 relative">
                    
                    {/* Sales Bar */}
                    <div className="w-4 sm:w-6 relative">
                      <motion.div
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isActive 
                            ? 'gradient-accent shadow-md shadow-blue-500/10' 
                            : 'bg-gray-200 group-hover:bg-gray-300'
                        }`}
                        initial={{ height: 0 }}
                        animate={{ height: `${salesHeight}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                      {/* Active indicator dot */}
                      {isActive && (
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white ring-2 ring-indigo-500/25" />
                      )}
                    </div>

                    {/* Revenue Bar */}
                    <div className="w-4 sm:w-6">
                      <motion.div
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isActive 
                            ? 'bg-indigo-600 shadow-md shadow-indigo-500/10' 
                            : 'bg-gray-100 group-hover:bg-gray-200'
                        }`}
                        initial={{ height: 0 }}
                        animate={{ height: `${revenueHeight}%` }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
                      />
                    </div>

                  </div>

                  {/* Month name label */}
                  <span className={`text-[11px] font-bold ${isActive ? 'text-blue-600 font-extrabold' : 'text-slate-400'} transition-colors relative z-10`}>
                    {d.month}
                  </span>
                </div>
              );
            })}

            {/* Absolute positioned interactive floating tooltip inside the chart */}
            <div 
              className="absolute pointer-events-none transition-all duration-300"
              style={{
                // Calculate position based on the month selected/hovered
                left: `${(MONTHLY_PERFORMANCE.findIndex(m => m.month === activeMonthData.month) / MONTHLY_PERFORMANCE.length) * 100 + 4}%`,
                bottom: `${(activeMonthData.revenue / maxVal) * 85 + 5}%`,
                transform: 'translateX(-25%) translateY(-10px)'
              }}
            >
              <div className="bg-slate-900 text-white rounded-xl py-2 px-3 shadow-xl text-left border border-slate-800 text-xs min-w-[120px]">
                <p className="font-bold text-[10px] text-slate-400 uppercase tracking-wide">{activeMonthData.month} 2026</p>
                <div className="flex items-center justify-between gap-4 mt-1">
                  <span className="flex items-center gap-1 text-slate-300 text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    Sales
                  </span>
                  <span className="font-bold text-white font-mono">{activeMonthData.sales}</span>
                </div>
                <div className="flex items-center justify-between gap-4 mt-0.5">
                  <span className="flex items-center gap-1 text-slate-300 text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    Revenue
                  </span>
                  <span className="font-bold text-white font-mono">${(activeMonthData.revenue / 1000).toFixed(1)}k</span>
                </div>
              </div>
              {/* Tooltip caret */}
              <div className="w-2.5 h-2.5 bg-slate-900 rotate-45 mx-auto -mt-1.5 shadow-md border-r border-b border-slate-900" />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
