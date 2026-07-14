import React, { useState } from 'react';
import { Employee } from '../types';
import { Search, Edit, Eye, UserPlus, Trash, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EmployeeTableProps {
  employees: Employee[];
  setEmployees: (employees: Employee[]) => void;
}

export default function EmployeeTable({ employees, setEmployees }: EmployeeTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Form states for edit/add
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formDept, setFormDept] = useState('');
  const [formPerformance, setFormPerformance] = useState(9.0);
  const [formGoal, setFormGoal] = useState(100);
  const [formBonus, setFormBonus] = useState(2000);

  const itemsPerPage = 5;

  // Filter & Search logic
  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalItems = filteredEmployees.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  // Open Edit Modal
  const handleOpenEdit = (emp: Employee) => {
    setSelectedEmployee(emp);
    setFormName(emp.name);
    setFormEmail(emp.email);
    setFormDept(emp.department);
    setFormPerformance(emp.performanceIndex);
    setFormGoal(emp.goalAchieved);
    setFormBonus(emp.calculatedBonus);
    setIsEditModalOpen(true);
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setFormName('');
    setFormEmail('');
    setFormDept('Ventas B2B');
    setFormPerformance(9.0);
    setFormGoal(100);
    setFormBonus(1500);
    setIsAddModalOpen(true);
  };

  // Save Edit
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee) return;

    const initials = formName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const updated = employees.map(emp => {
      if (emp.id === selectedEmployee.id) {
        return {
          ...emp,
          name: formName,
          email: formEmail,
          department: formDept,
          avatarInitials: initials || 'EM',
          performanceIndex: Number(formPerformance),
          goalAchieved: Number(formGoal),
          calculatedBonus: Number(formBonus)
        };
      }
      return emp;
    });

    setEmployees(updated);
    setIsEditModalOpen(false);
    setSelectedEmployee(null);
  };

  // Save Add
  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = formName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      name: formName,
      email: formEmail,
      avatarInitials: initials || 'NE',
      department: formDept,
      performanceIndex: Number(formPerformance),
      goalAchieved: Number(formGoal),
      calculatedBonus: Number(formBonus)
    };

    setEmployees([newEmp, ...employees]);
    setIsAddModalOpen(false);
  };

  // Delete Employee
  const handleDeleteEmployee = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este colaborador?')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  // Quick performance index bar color mapper
  const getPerformanceColor = (val: number) => {
    if (val >= 9.0) return 'bg-emerald-500';
    if (val >= 8.0) return 'bg-blue-600';
    if (val >= 7.0) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getPerformanceTextClass = (val: number) => {
    if (val >= 9.0) return 'text-emerald-600';
    if (val >= 8.0) return 'text-blue-600';
    if (val >= 7.0) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <div className="modern-card bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" id="employee-table-container">
      
      {/* Table Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-4">
          <h3 className="font-bold text-lg font-display text-slate-950">Resumen de Bonos de Empleados</h3>
          
          {/* Custom Search Input */}
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Buscar colaborador..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-full text-xs font-semibold text-slate-700 outline-none w-64 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Add Employee Button */}
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2 text-xs font-semibold shadow-md shadow-blue-600/10 transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Agregar Colaborador
        </button>
      </div>

      {/* Mobile Search Input */}
      <div className="p-4 sm:hidden border-b border-gray-100">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar colaborador..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 focus:border-blue-500 rounded-xl text-xs font-semibold text-slate-700 outline-none w-full"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* The Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Empleado</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Departamento</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Indice Desempeño</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Meta Lograda</th>
              <th className="px-6 py-4 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">Bono Calculado</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedEmployees.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium text-xs">
                  No se encontraron colaboradores con los criterios de búsqueda.
                </td>
              </tr>
            ) : (
              paginatedEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50/50 transition-colors">
                  
                  {/* Name / Email / Avatar */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full gradient-accent bg-blue-100 flex items-center justify-center font-bold text-white text-xs shadow-sm">
                        {emp.avatarInitials}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs">{emp.name}</p>
                        <p className="text-[10px] text-slate-500">{emp.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 bg-gray-100 rounded-full font-bold text-[10px] text-slate-700">
                      {emp.department}
                    </span>
                  </td>

                  {/* Performance Index & micro bar */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold text-xs ${getPerformanceTextClass(emp.performanceIndex)}`}>
                        {emp.performanceIndex.toFixed(1)}
                      </span>
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getPerformanceColor(emp.performanceIndex)} rounded-full`}
                          style={{ width: `${emp.performanceIndex * 10}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Goal Achieved percentage */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`font-bold text-xs ${emp.goalAchieved >= 100 ? 'text-emerald-600' : 'text-blue-600'}`}>
                      {emp.goalAchieved}%
                    </span>
                  </td>

                  {/* Calculated Bonus */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <p className="font-bold text-slate-900 text-xs font-mono">
                      ${emp.calculatedBonus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(emp)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar colaborador"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEmployee(emp.id)}
                        className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Eliminar colaborador"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Pagination Footer */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-medium text-slate-500">
          Mostrando <span className="font-semibold text-slate-800">{Math.min(startIndex + 1, totalItems)}</span> a <span className="font-semibold text-slate-800">{Math.min(startIndex + itemsPerPage, totalItems)}</span> de <span className="font-semibold text-slate-800">{totalItems}</span> colaboradores
        </p>
        <div className="flex gap-1.5">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Anterior
          </button>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Siguiente
          </button>
        </div>
      </div>

      {/* Add / Edit Modals */}
      <AnimatePresence>
        {(isEditModalOpen || isAddModalOpen) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl border border-gray-100 max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h4 className="font-bold text-sm text-slate-900 font-display">
                  {isEditModalOpen ? 'Editar Métricas de Colaborador' : 'Agregar Nuevo Colaborador'}
                </h4>
                <button 
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setIsAddModalOpen(false);
                  }}
                  className="p-1 hover:bg-gray-200 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={isEditModalOpen ? handleSaveEdit : handleSaveAdd} className="p-6 space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Ej. Alejandro Morales"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="alejandro@boltshift.com"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>

                {/* Department & Bonus */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Departamento</label>
                    <select
                      value={formDept}
                      onChange={(e) => setFormDept(e.target.value)}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white outline-none"
                    >
                      <option value="Ventas B2B">Ventas B2B</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Operaciones">Operaciones</option>
                      <option value="Soporte IT">Soporte IT</option>
                      <option value="Finanzas">Finanzas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Bono Calculado ($)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formBonus}
                      onChange={(e) => setFormBonus(Number(e.target.value))}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                {/* Performance index and goal achieved */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Índice Desempeño (0-10)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      max="10"
                      step="0.1"
                      value={formPerformance}
                      onChange={(e) => setFormPerformance(Number(e.target.value))}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Meta Lograda (%)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formGoal}
                      onChange={(e) => setFormGoal(Number(e.target.value))}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                {/* Submit Actions */}
                <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditModalOpen(false);
                      setIsAddModalOpen(false);
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/15 transition-colors"
                  >
                    {isEditModalOpen ? 'Guardar Cambios' : 'Agregar Colaborador'}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
