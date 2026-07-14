export interface Order {
  id: string;
  productName: string;
  productImage?: string;
  date: string;
  customerName: string;
  customerEmail: string;
  category: string;
  status: 'Completed' | 'Pending' | 'Shipped' | 'Cancelled';
  items: number;
  total: number;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  department: string;
  performanceIndex: number; // e.g. 9.4 (out of 10)
  goalAchieved: number; // percentage, e.g. 112 for 112%
  calculatedBonus: number; // dollar amount, e.g. 2450.00
}

export type ActiveTab = 'kpis' | 'sales' | 'team' | 'reports';

export interface PerformanceData {
  month: string;
  sales: number;
  revenue: number;
  salesTarget: number;
  revenueTarget: number;
}
