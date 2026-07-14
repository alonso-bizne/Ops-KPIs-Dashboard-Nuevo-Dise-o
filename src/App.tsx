import { useState } from 'react';
import { ActiveTab, Employee, Order } from './types';
import { INITIAL_EMPLOYEES, INITIAL_ORDERS } from './data';
import Header from './components/Header';
import KPIsGrid from './components/KPIsGrid';
import PerformanceChart from './components/PerformanceChart';
import GaugeChart from './components/GaugeChart';
import EmployeeTable from './components/EmployeeTable';
import OrderTable from './components/OrderTable';
import { Upload, ChevronDown, Download, Filter, RefreshCw, FileSpreadsheet, Users, Wallet, ShieldCheck, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('kpis');
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [isExporting, setIsExporting] = useState(false);

  // Dynamic calculations for overall metrics
  const totalCompletedSalesAmount = orders
    .filter(o => o.status === 'Completed' || o.status === 'Shipped')
    .reduce((sum, o) => sum + o.total, 0);

  // Download simulation for CSV
  const handleExportData = () => {
    setIsExporting(true);
    setTimeout(() => {
      // Create and download a simple CSV representing current state
      const headers = activeTab === 'sales' 
        ? "Order ID,Product,Date,Customer,Category,Status,Total\n"
        : "ID,Employee,Email,Department,Performance,Goal,Bonus\n";
      
      const rows = activeTab === 'sales'
        ? orders.map(o => `${o.id},"${o.productName}",${o.date},"${o.customerName}",${o.category},${o.status},${o.total}`).join('\n')
        : employees.map(e => `${e.id},"${e.name}",${e.email},"${e.department}",${e.performanceIndex},${e.goalAchieved}%,${e.calculatedBonus}`).join('\n');

      const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `boltshift_${activeTab}_report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsExporting(false);
    }, 800);
  };

  // Dynamic values based on active tab
  const dashboardTitle = activeTab === 'sales' ? 'Sales Performance Overview' : 'Dashboard de KPIs';
  const dashboardSubtitle = activeTab === 'sales' 
    ? 'Summary of transactions, products, client accounts and revenues.' 
    : 'Resumen detallado de rendimiento y cumplimiento corporativo de colaboradores.';

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-slate-900 font-sans flex flex-col">
      
      {/* Dynamic Navigation Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 space-y-6">
        
        {/* Sub-Header & Main Action Bars */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.h1 
              key={dashboardTitle}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold font-display text-slate-950 tracking-tight"
            >
              {dashboardTitle}
            </motion.h1>
            <p className="text-xs text-slate-500 mt-1 font-medium">{dashboardSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Calendar Selector */}
            <div className="flex items-center gap-1.5 bg-white border border-gray-200/80 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors">
              <span>Este Mes</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>

            {/* Simulated Data Export button */}
            <button 
              onClick={handleExportData}
              disabled={isExporting}
              className="flex items-center gap-1.5 bg-white border border-gray-200/80 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-500" />
                  <span>Exportando...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Exportar</span>
                </>
              )}
            </button>

            {/* Quick Refresh simulation */}
            <button 
              onClick={() => {
                setEmployees(INITIAL_EMPLOYEES);
                setOrders(INITIAL_ORDERS);
              }}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2 text-xs font-semibold shadow-md shadow-blue-500/15 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restablecer</span>
            </button>
          </div>
        </div>

        {/* 1. KPIs Row */}
        <KPIsGrid activeTab={activeTab} employees={employees} orders={orders} />

        {/* 2. Charts Section (Double Column Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PerformanceChart activeTab={activeTab} ordersCount={orders.length} />
          </div>
          <div>
            <GaugeChart 
              activeTab={activeTab} 
              salesCount={orders.length + 2340} 
              revenueTotal={totalCompletedSalesAmount + 142500} 
            />
          </div>
        </div>

        {/* 3. Team Management OR Order Tracking Section */}
        <AnimatePresence mode="wait">
          {activeTab === 'team' || activeTab === 'kpis' ? (
            <motion.div
              key="team-table"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <EmployeeTable employees={employees} setEmployees={setEmployees} />
            </motion.div>
          ) : (
            <motion.div
              key="sales-table"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <OrderTable orders={orders} setOrders={setOrders} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Informative Tip Banner */}
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-xs text-white font-sans">Visualización Interactiva de KPIs y Ventas</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Esta aplicación es una simulación interactiva con persistencia de estado local. Puedes agregar, editar y eliminar registros en tiempo real para ver cómo cambian los KPIs generales.
              </p>
            </div>
          </div>
          <div className="text-xs text-blue-400 font-bold bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/25 shrink-0">
            Modo: {activeTab === 'sales' ? 'Vista de Ventas' : 'Vista de KPIs Corporativos'}
          </div>
        </div>

      </main>

      {/* Humble visual footer */}
      <footer className="bg-white border-t border-gray-100/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 font-semibold font-display">
          © 2026 Boltshift Technologies. Todos los derechos reservados.
        </div>
      </footer>

    </div>
  );
}
