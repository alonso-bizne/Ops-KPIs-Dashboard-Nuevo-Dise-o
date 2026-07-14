import { Order, Employee, PerformanceData } from './types';

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-9823",
    productName: "Licencias de Software SaaS Enterprise",
    date: "2026-07-12",
    customerName: "Bancolombia S.A.",
    customerEmail: "compras@bancolombia.co",
    category: "Software",
    status: "Completed",
    items: 250,
    total: 12500.00
  },
  {
    id: "ORD-9822",
    productName: "Soporte Técnico Premium Anual",
    date: "2026-07-11",
    customerName: "Claro Colombia",
    customerEmail: "soporte.it@claro.com.co",
    category: "Servicios",
    status: "Completed",
    items: 1,
    total: 3500.00
  },
  {
    id: "ORD-9821",
    productName: "Dispositivos IoT Gateway Pro",
    date: "2026-07-10",
    customerName: "Alquería Logística",
    customerEmail: "control@alqueria.com.co",
    category: "Hardware",
    status: "Shipped",
    items: 45,
    total: 5850.00
  },
  {
    id: "ORD-9820",
    productName: "Consultoría en Ciberseguridad",
    date: "2026-07-08",
    customerName: "Ecopetrol",
    customerEmail: "ciberseg@ecopetrol.com",
    category: "Consultoría",
    status: "Completed",
    items: 1,
    total: 15400.00
  },
  {
    id: "ORD-9819",
    productName: "Cuentas Cloud Hosting Dedicado",
    date: "2026-07-07",
    customerName: "Rappi SAS",
    customerEmail: "infra@rappi.com",
    category: "Software",
    status: "Pending",
    items: 12,
    total: 2400.00
  },
  {
    id: "ORD-9818",
    productName: "Sensores Industriales de Temperatura",
    date: "2026-07-06",
    customerName: "Corona S.A.",
    customerEmail: "suministros@corona.com",
    category: "Hardware",
    status: "Cancelled",
    items: 15,
    total: 1200.00
  },
  {
    id: "ORD-9817",
    productName: "Módulo Analytics Avanzado",
    date: "2026-07-05",
    customerName: "MercadoLibre Co",
    customerEmail: "analytics@mercadolibre.com",
    category: "Software",
    status: "Completed",
    items: 5,
    total: 4500.00
  },
  {
    id: "ORD-9816",
    productName: "Capacitación DevOps Certificada",
    date: "2026-07-04",
    customerName: "Globant Colombia",
    customerEmail: "academy@globant.com",
    category: "Servicios",
    status: "Shipped",
    items: 20,
    total: 6200.00
  },
  {
    id: "ORD-9815",
    productName: "Switches Ethernet de Red L3",
    date: "2026-07-02",
    customerName: "Nutresa",
    customerEmail: "redes@nutresa.com.co",
    category: "Hardware",
    status: "Completed",
    items: 8,
    total: 7800.00
  },
  {
    id: "ORD-9814",
    productName: "Auditoría de Cumplimiento ISO 27001",
    date: "2026-06-29",
    customerName: "Davivienda",
    customerEmail: "seguridad@davivienda.com",
    category: "Consultoría",
    status: "Completed",
    items: 1,
    total: 18500.00
  },
  {
    id: "ORD-9813",
    productName: "Licencias Software ERP",
    date: "2026-06-28",
    customerName: "Sura Seguros",
    customerEmail: "ti@sura.com",
    category: "Software",
    status: "Pending",
    items: 50,
    total: 9500.00
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "emp-1",
    name: "Alejandro Morales",
    email: "alejandro.m@boltshift.com",
    avatarInitials: "AM",
    department: "Ventas B2B",
    performanceIndex: 9.4,
    goalAchieved: 112,
    calculatedBonus: 2450.00
  },
  {
    id: "emp-2",
    name: "Lucía Vargas",
    email: "lucia.v@boltshift.com",
    avatarInitials: "LV",
    department: "Marketing",
    performanceIndex: 8.7,
    goalAchieved: 98,
    calculatedBonus: 1820.00
  },
  {
    id: "emp-3",
    name: "Ricardo Peña",
    email: "ricardo.p@boltshift.com",
    avatarInitials: "RP",
    department: "Operaciones",
    performanceIndex: 7.2,
    goalAchieved: 84,
    calculatedBonus: 950.00
  },
  {
    id: "emp-4",
    name: "Carolina Herrera",
    email: "carolina.h@boltshift.com",
    avatarInitials: "CH",
    department: "Ventas B2B",
    performanceIndex: 9.1,
    goalAchieved: 105,
    calculatedBonus: 2100.00
  },
  {
    id: "emp-5",
    name: "Mateo Sanabria",
    email: "mateo.s@boltshift.com",
    avatarInitials: "MS",
    department: "Soporte IT",
    performanceIndex: 8.5,
    goalAchieved: 100,
    calculatedBonus: 1650.00
  },
  {
    id: "emp-6",
    name: "Gabriela Gómez",
    email: "gabriela.g@boltshift.com",
    avatarInitials: "GG",
    department: "Recursos Humanos",
    performanceIndex: 9.6,
    goalAchieved: 115,
    calculatedBonus: 2600.00
  },
  {
    id: "emp-7",
    name: "Daniel Restrepo",
    email: "daniel.r@boltshift.com",
    avatarInitials: "DR",
    department: "Finanzas",
    performanceIndex: 8.0,
    goalAchieved: 90,
    calculatedBonus: 1200.00
  },
  {
    id: "emp-8",
    name: "Sofía Castro",
    email: "sofia.c@boltshift.com",
    avatarInitials: "SC",
    department: "Marketing",
    performanceIndex: 7.9,
    goalAchieved: 88,
    calculatedBonus: 1100.00
  },
  {
    id: "emp-9",
    name: "Esteban López",
    email: "esteban.l@boltshift.com",
    avatarInitials: "EL",
    department: "Ventas B2B",
    performanceIndex: 9.8,
    goalAchieved: 120,
    calculatedBonus: 2900.00
  },
  {
    id: "emp-10",
    name: "Camila Ruiz",
    email: "camila.r@boltshift.com",
    avatarInitials: "CR",
    department: "Operaciones",
    performanceIndex: 6.9,
    goalAchieved: 79,
    calculatedBonus: 800.00
  }
];

export const MONTHLY_PERFORMANCE: PerformanceData[] = [
  { month: "May", sales: 280, revenue: 3200, salesTarget: 300, revenueTarget: 3500 },
  { month: "Jun", sales: 190, revenue: 2100, salesTarget: 250, revenueTarget: 2800 },
  { month: "Jul", sales: 310, revenue: 3800, salesTarget: 320, revenueTarget: 4000 },
  { month: "Aug", sales: 440, revenue: 4500, salesTarget: 400, revenueTarget: 4200 },
  { month: "Sep", sales: 240, revenue: 2900, salesTarget: 280, revenueTarget: 3000 },
  { month: "Oct", sales: 380, revenue: 4100, salesTarget: 350, revenueTarget: 4000 },
  { month: "Nov", sales: 410, revenue: 4800, salesTarget: 380, revenueTarget: 4500 },
  { month: "Dec", sales: 330, revenue: 3600, salesTarget: 350, revenueTarget: 3800 }
];
