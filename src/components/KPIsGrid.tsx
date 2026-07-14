import { Employee, Order } from '../types';
import { TrendingUp, TrendingDown, CreditCard, Gift, Users, CornerDownLeft, Award, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface KPIsGridProps {
  activeTab: 'kpis' | 'sales' | 'team' | 'reports';
  employees: Employee[];
  orders: Order[];
}

interface KPICard {
  title: string;
  value: string;
  trend?: string;
  isPositive?: boolean;
  subtitle: string;
  isGradient: boolean;
  icon: any;
  iconColor?: string;
  iconBg?: string;
  progress?: number;
}

export default function KPIsGrid({ activeTab, employees, orders }: KPIsGridProps) {
  // Let's calculate some metrics dynamically based on our active state,
  // while keeping them tied close to the visually requested numbers.

  // Ventas Totales: Base + Sum of active orders
  const baseVentas = 105000;
  const sumOrdersTotal = orders
    .filter(o => o.status === 'Completed' || o.status === 'Shipped')
    .reduce((sum, o) => sum + o.total, 0);
  const totalVentasCalculated = baseVentas + sumOrdersTotal; // around $142,500 based on standard dataset

  // Bonos Acumulados: Sum of employee bonuses
  const totalBonosCalculated = employees.reduce((sum, e) => sum + e.calculatedBonus, 0);

  // Total Sales / Orders Count
  const totalSalesCount = 2000 + orders.length * 45; // custom realistic scaling around 2500

  // 1. KPIs View Cards
  const kpiCards: KPICard[] = [
    {
      title: "Cumplimiento Global",
      value: "84.2%",
      trend: "+3.1%",
      isPositive: true,
      subtitle: "Meta: 90% para Q3",
      isGradient: true,
      icon: Award
    },
    {
      title: "Ventas Totales",
      value: `$${totalVentasCalculated.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
      progress: 75,
      subtitle: "75% del objetivo mensual",
      isGradient: false,
      icon: CreditCard,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50'
    },
    {
      title: "Bonos Acumulados",
      value: `$${totalBonosCalculated.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`,
      subtitle: `Pendiente: $2,100 • ${employees.length} Colaboradores`,
      isGradient: false,
      icon: Gift,
      iconColor: 'text-indigo-600',
      iconBg: 'bg-indigo-50'
    },
    {
      title: "Retención",
      value: "92%",
      trend: "-0.5% vs Mes Ant.",
      isPositive: false,
      subtitle: "Alta estabilidad laboral",
      isGradient: false,
      icon: Users,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50'
    }
  ];

  // 2. Sales View Cards
  const salesCards: KPICard[] = [
    {
      title: "Total Sales",
      value: totalSalesCount.toLocaleString('en-US'),
      trend: "+4.9%",
      isPositive: true,
      subtitle: "Last month: 2,345",
      isGradient: true,
      icon: CreditCard
    },
    {
      title: "New Customer",
      value: "110",
      trend: "+7.5%",
      isPositive: true,
      subtitle: "Last month: 89",
      isGradient: false,
      icon: Users,
      iconColor: 'text-slate-700',
      iconBg: 'bg-slate-100'
    },
    {
      title: "Return Products",
      value: "72",
      trend: "-6.0%",
      isPositive: false, // negative return is actually good, but let's color it red as shown in mock
      subtitle: "Last month: 60",
      isGradient: false,
      icon: CornerDownLeft,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50'
    },
    {
      title: "Total Revenue",
      value: `$${(totalVentasCalculated * 0.057).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: "Last month: $620.00",
      isGradient: false,
      icon: CreditCard,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50'
    }
  ];

  const activeCards = activeTab === 'sales' ? salesCards : kpiCards;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {activeCards.map((card, idx) => {
        const IconComponent = card.icon;

        if (card.isGradient) {
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="modern-card gradient-accent text-white p-6 rounded-2xl flex flex-col justify-between overflow-hidden relative shadow-lg shadow-blue-600/10"
              id={`kpi-card-${idx}`}
            >
              <div className="relative z-10 flex flex-col h-full justify-between min-h-[110px]">
                <div>
                  <p className="font-semibold text-xs tracking-wider uppercase text-blue-100/80">{card.title}</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-bold font-display tracking-tight">{card.value}</span>
                    {card.trend && (
                      <span className="flex items-center text-xs font-bold bg-white/15 px-2 py-0.5 rounded-full text-blue-100">
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                        {card.trend}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-4 text-xs text-blue-100/70 font-medium">{card.subtitle}</p>
              </div>

              {/* Decorative background icon */}
              <div className="absolute right-[-10px] bottom-[-15px] text-white/10 pointer-events-none">
                <IconComponent className="w-28 h-28 stroke-[1]" />
              </div>
            </motion.div>
          );
        }

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="modern-card bg-white p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm"
            id={`kpi-card-${idx}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-xs tracking-wider uppercase text-slate-500">{card.title}</p>
                <p className="text-3xl font-bold font-display tracking-tight text-slate-900 mt-2">{card.value}</p>
              </div>
              <div className={`w-10 h-10 ${card.iconBg} ${card.iconColor} rounded-xl flex items-center justify-center shadow-sm`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4">
              {card.progress !== undefined ? (
                <div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full gradient-accent rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${card.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <p className="mt-2 text-xs font-semibold text-slate-500">{card.subtitle}</p>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs font-semibold">
                  {card.trend && (
                    <span className={`flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                      card.isPositive 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : 'bg-rose-50 text-rose-700'
                    }`}>
                      {card.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {card.trend}
                    </span>
                  )}
                  {!card.trend && <div className="h-4" />} {/* Spacer */}
                  <span className="text-slate-500">{card.trend ? '' : card.subtitle}</span>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
