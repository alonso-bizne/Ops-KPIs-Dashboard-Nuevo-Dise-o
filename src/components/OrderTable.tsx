import React, { useState } from 'react';
import { Order } from '../types';
import { Search, Plus, Filter, ArrowUpDown, Trash, Check, X, Calendar, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderTableProps {
  orders: Order[];
  setOrders: (orders: Order[]) => void;
}

export default function OrderTable({ orders, setOrders }: OrderTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'total' | 'id'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Form states
  const [formId, setFormId] = useState('');
  const [formProduct, setFormProduct] = useState('');
  const [formCustomer, setFormCustomer] = useState('');
  const [formCustomerEmail, setFormCustomerEmail] = useState('');
  const [formCategory, setFormCategory] = useState('Software');
  const [formStatus, setFormStatus] = useState<'Completed' | 'Pending' | 'Shipped' | 'Cancelled'>('Pending');
  const [formItems, setFormItems] = useState(1);
  const [formTotal, setFormTotal] = useState(1500);

  // Sorting helper
  const handleSort = (field: 'date' | 'total' | 'id') => {
    if (sortBy === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Filter & Search
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || order.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  }).sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (sortBy === 'total') {
      comparison = a.total - b.total;
    } else if (sortBy === 'id') {
      comparison = a.id.localeCompare(b.id);
    }
    return sortOrder === 'desc' ? -comparison : comparison;
  });

  // Open Edit Order
  const handleOpenEdit = (order: Order) => {
    setSelectedOrder(order);
    setFormId(order.id);
    setFormProduct(order.productName);
    setFormCustomer(order.customerName);
    setFormCustomerEmail(order.customerEmail);
    setFormCategory(order.category);
    setFormStatus(order.status);
    setFormItems(order.items);
    setFormTotal(order.total);
    setIsEditOpen(true);
  };

  // Save Order (Edit)
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    const updated = orders.map(o => {
      if (o.id === selectedOrder.id) {
        return {
          ...o,
          productName: formProduct,
          customerName: formCustomer,
          customerEmail: formCustomerEmail,
          category: formCategory,
          status: formStatus,
          items: Number(formItems),
          total: Number(formTotal)
        };
      }
      return o;
    });

    setOrders(updated);
    setIsEditOpen(false);
    setSelectedOrder(null);
  };

  // Save Order (Add)
  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      id: `ORD-${randomNum}`,
      productName: formProduct,
      date: new Date().toISOString().split('T')[0],
      customerName: formCustomer,
      customerEmail: formCustomerEmail,
      category: formCategory,
      status: formStatus,
      items: Number(formItems),
      total: Number(formTotal)
    };

    setOrders([newOrder, ...orders]);
    setIsAddOpen(false);
  };

  // Delete Order
  const handleDeleteOrder = (id: string) => {
    if (confirm('Are you sure you want to delete this order record?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  // Status badges color mapper
  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Shipped':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="modern-card bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" id="order-table-container">
      
      {/* Table Header Controls */}
      <div className="p-6 border-b border-gray-100 bg-gray-50/50 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg font-display text-slate-950">Recent orders</h3>
            <p className="text-xs text-slate-500 mt-0.5">Manage accounts, order status, and customer payments</p>
          </div>
          
          <button
            onClick={() => {
              setFormProduct('');
              setFormCustomer('');
              setFormCustomerEmail('');
              setFormCategory('Software');
              setFormStatus('Pending');
              setFormItems(1);
              setFormTotal(1000);
              setIsAddOpen(true);
            }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2 text-xs font-semibold shadow-md shadow-blue-600/10 transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            New Order
          </button>
        </div>

        {/* Filter controls row */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search products or customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl text-xs font-semibold text-slate-700 outline-none w-full transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-slate-700 focus:border-blue-500 outline-none"
          >
            <option value="all">All Categories</option>
            <option value="Software">Software</option>
            <option value="Hardware">Hardware</option>
            <option value="Servicios">Services</option>
            <option value="Consultoría">Consulting</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-slate-700 focus:border-blue-500 outline-none"
          >
            <option value="all">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Sort By controls */}
          <div className="flex bg-gray-100 p-1 rounded-xl gap-0.5 border border-gray-200">
            <button 
              onClick={() => handleSort('date')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${sortBy === 'date' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Date {sortBy === 'date' && (sortOrder === 'desc' ? '↓' : '↑')}
            </button>
            <button 
              onClick={() => handleSort('total')}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${sortBy === 'total' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Total {sortBy === 'total' && (sortOrder === 'desc' ? '↓' : '↑')}
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Product Info</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Items</th>
              <th className="px-6 py-4 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-4 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-12 text-center text-slate-400 text-xs font-semibold">
                  No orders found matching the filter criteria.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/40 transition-colors">
                  
                  {/* Product Details */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs uppercase shadow-sm border border-blue-100">
                        {order.productName.substring(0, 2)}
                      </div>
                      <span className="font-bold text-slate-900 text-xs max-w-[200px] truncate block" title={order.productName}>
                        {order.productName}
                      </span>
                    </div>
                  </td>

                  {/* Order ID */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-xs text-slate-500 font-medium">{order.id}</span>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {order.date}
                    </div>
                  </td>

                  {/* Customer details */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="font-bold text-slate-950 text-xs">{order.customerName}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{order.customerEmail}</p>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-slate-600 text-xs font-semibold">{order.category}</span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-block px-2.5 py-1 text-[10px] font-bold rounded-full border ${getStatusBadge(order.status)}`}>
                      {order.status}
                    </span>
                  </td>

                  {/* Items count */}
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="text-slate-600 text-xs font-mono font-bold">{order.items}</span>
                  </td>

                  {/* Total price */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="font-mono text-xs font-extrabold text-slate-900">
                      ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>

                  {/* Actions column */}
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(order)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit order"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove record"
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

      {/* Orders count footer */}
      <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
        <p className="text-xs text-slate-500 font-semibold">
          Total: <span className="text-slate-950 font-bold">{filteredOrders.length} orders</span> displayed
        </p>
      </div>

      {/* Add / Edit Order Modals */}
      <AnimatePresence>
        {(isAddOpen || isEditOpen) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl border border-gray-100 max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h4 className="font-bold text-sm text-slate-900 font-display">
                  {isEditOpen ? 'Edit Order Details' : 'Add New Order Record'}
                </h4>
                <button 
                  onClick={() => {
                    setIsAddOpen(false);
                    setIsEditOpen(false);
                  }}
                  className="p-1 hover:bg-gray-200 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={isEditOpen ? handleSaveEdit : handleSaveAdd} className="p-6 space-y-4">
                
                {/* Product Name */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Product / Service</label>
                  <input
                    type="text"
                    required
                    value={formProduct}
                    onChange={(e) => setFormProduct(e.target.value)}
                    placeholder="e.g. Premium Analytics License"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>

                {/* Customer Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Customer Name</label>
                    <input
                      type="text"
                      required
                      value={formCustomer}
                      onChange={(e) => setFormCustomer(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Customer Email</label>
                    <input
                      type="email"
                      required
                      value={formCustomerEmail}
                      onChange={(e) => setFormCustomerEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Category</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white outline-none"
                    >
                      <option value="Software">Software</option>
                      <option value="Hardware">Hardware</option>
                      <option value="Servicios">Services</option>
                      <option value="Consultoría">Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Status</label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Items & Total Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Items Count</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formItems}
                      onChange={(e) => setFormItems(Number(e.target.value))}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Total Amount ($)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formTotal}
                      onChange={(e) => setFormTotal(Number(e.target.value))}
                      className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                {/* Action button triggers */}
                <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddOpen(false);
                      setIsEditOpen(false);
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/15 transition-colors"
                  >
                    {isEditOpen ? 'Save Changes' : 'Create Order'}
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
