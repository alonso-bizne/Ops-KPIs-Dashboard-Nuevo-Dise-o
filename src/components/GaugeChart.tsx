import { ArrowUpRight, ArrowDownRight, ShoppingBag, Coins } from 'lucide-react';
import { motion } from 'motion/react';

interface GaugeChartProps {
  activeTab: 'kpis' | 'sales' | 'team' | 'reports';
  salesCount: number;
  revenueTotal: number;
}

export default function GaugeChart({ activeTab, salesCount, revenueTotal }: GaugeChartProps) {
  // Let's create an animated circular gauge using SVG stroke-dasharray.
  // Radius of the circle is 40. Circumference is 2 * PI * R = 2 * 3.14159 * 40 = 251.3
  // 70.8% of progress means we offset the stroke by: 251.3 * (1 - 0.708) = 73.3
  // Or in SVG layout, if we use stroke-dashoffset:
  // Circumference = 251.2
  // 70.8% growth percentage = 70.8 / 100 * 251.2 = 177.85 active.
  // Dashoffset = 251.2 - 177.85 = 73.35.

  const growthIndex = 70.8;
  const dashoffset = 251.2 - (251.2 * growthIndex) / 100;

  return (
    <div className="modern-card bg-white p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm h-full">
      <div className="text-center w-full">
        <h3 className="font-bold text-base font-display text-slate-950">
          {activeTab === 'sales' ? 'Sales Overview' : 'Crecimiento de Ventas'}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          {activeTab === 'sales' ? 'Live sales target tracking' : 'Comparativa Trimestral'}
        </p>

        {/* Animated Semicircular / Circular Gauge */}
        <div className="relative flex items-center justify-center my-8">
          <svg className="gauge-svg w-44 h-44" viewBox="0 0 100 100">
            {/* Background Circle */}
            <circle 
              className="text-gray-100" 
              cx="50" 
              cy="50" 
              fill="transparent" 
              r="40" 
              stroke="currentColor" 
              strokeWidth="8"
            />
            {/* Animated Progress Circle with gradient */}
            <motion.circle 
              className="gauge-circle text-blue-600"
              cx="50" 
              cy="50" 
              fill="transparent" 
              r="40" 
              stroke="url(#blue-gradient)" 
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: dashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#004ac6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Core Gauge Stat */}
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-extrabold font-display text-slate-950 tracking-tight">{growthIndex}%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              {activeTab === 'sales' ? 'Sales Growth' : 'Growth Index'}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Detailed Breakdown Stat Chips */}
      <div className="w-full space-y-3 mt-auto">
        
        {/* Sales count chip */}
        <div className="flex items-center justify-between p-3.5 bg-gray-50/70 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                {activeTab === 'sales' ? 'Number of Sales' : 'Ventas Totales'}
              </p>
              <p className="font-extrabold text-sm text-slate-900 mt-0.5">{salesCount.toLocaleString()}</p>
            </div>
          </div>
          {activeTab === 'sales' && (
            <span className="flex items-center gap-0.5 text-[10px] font-bold bg-amber-500/10 text-amber-700 px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3 h-3" />
              4.5%
            </span>
          )}
        </div>

        {/* Revenue total chip */}
        <div className="flex items-center justify-between p-3.5 bg-gray-50/70 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase font-sans">
                {activeTab === 'sales' ? 'Total Revenue' : 'Revenue Total'}
              </p>
              <p className="font-extrabold text-sm text-slate-900 mt-0.5">
                ${(revenueTotal / 1000).toFixed(1)}k
              </p>
            </div>
          </div>
          {activeTab === 'sales' && (
            <span className="flex items-center gap-0.5 text-[10px] font-bold bg-slate-950 text-white px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3 h-3" />
              4.5%
            </span>
          )}
        </div>

      </div>
    </div>
  );
}
