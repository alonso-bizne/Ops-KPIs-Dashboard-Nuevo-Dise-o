import { ActiveTab } from '../types';
import { Bolt, Bell, Settings, Menu } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('kpis')}>
          <div className="w-8 h-8 gradient-accent rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/25">
            <Bolt className="w-4 h-4 fill-white text-white" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-slate-900">Boltshift</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-gray-100/70 p-1.5 rounded-full">
          <button
            onClick={() => setActiveTab('kpis')}
            className={`rounded-full px-5 py-2 font-semibold text-xs tracking-wide transition-all ${
              activeTab === 'kpis'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-gray-200/50'
            }`}
          >
            Dashboard de KPIs
          </button>
          <button
            onClick={() => setActiveTab('sales')}
            className={`rounded-full px-5 py-2 font-semibold text-xs tracking-wide transition-all ${
              activeTab === 'sales'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-gray-200/50'
            }`}
          >
            Sales Overview
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`rounded-full px-5 py-2 font-semibold text-xs tracking-wide transition-all ${
              activeTab === 'team'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-gray-200/50'
            }`}
          >
            Colaboradores
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-xs text-slate-950 font-sans">Oripio Studio</p>
              <p className="text-[10px] text-slate-500">oripio@helo.mail</p>
            </div>
            <div className="relative group">
              <img
                className="w-10 h-10 rounded-full border-2 border-blue-500/20 object-cover group-hover:border-blue-500 transition-colors cursor-pointer"
                alt="Oripio Studio Headshot"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7p5G5a8NcGC-miMbcFwPz-XA-E6PQUeF-otdaoaGogHDj8pJ81ilPdf_HAo6x2M5g81ZuPEYcdQN0RhQMWybvVQ-3guol55sMsHq1OsaFpOhqBrczjcZ8ABGHOzpraQWtTwL99SS4gxDNdiSG6GNeIv-D2buJ6OG8vvs_rxfbK9CKOhHNBqPte74h-W9y2NWjOrfCaWUtosY2SphkaBJqJVXSB6HMmMwgDLoLOG7H4r98IFEn2ciFdagkEuwThPZLky1oQe_063U"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile Nav bar */}
      <div className="flex md:hidden justify-center bg-gray-50 border-t border-gray-100 p-2 gap-1">
        <button
          onClick={() => setActiveTab('kpis')}
          className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold ${
            activeTab === 'kpis' ? 'bg-slate-900 text-white' : 'text-slate-600'
          }`}
        >
          KPIs
        </button>
        <button
          onClick={() => setActiveTab('sales')}
          className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold ${
            activeTab === 'sales' ? 'bg-slate-900 text-white' : 'text-slate-600'
          }`}
        >
          Sales
        </button>
        <button
          onClick={() => setActiveTab('team')}
          className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold ${
            activeTab === 'team' ? 'bg-slate-900 text-white' : 'text-slate-600'
          }`}
        >
          Colaboradores
        </button>
      </div>
    </header>
  );
}
