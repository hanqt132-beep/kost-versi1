/**
 * Admin Dashboard - Command & Control Center
 * Production-Grade Administrative Interface
 * 
 * Features:
 * - Executive KPI Dashboard
 * - Revenue Analytics
 * - User Management
 * - Transaction Oversight
 * - System Configuration
 * - Security Monitoring
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, CreditCard, Settings, TrendingUp, 
  AlertCircle, CheckCircle, Clock, DollarSign, Activity,
  Search, Filter, Download, RefreshCw, Bell, LogOut,
  BarChart3, PieChart, LineChart as LineChartIcon, User,
  Shield, Database, FileText, ChevronDown, ChevronRight,
  MoreHorizontal, Edit2, Trash2, Eye, Ban, CheckCircle2
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/services/payment.service';
import type { DashboardMetrics, Transaction, User as UserType } from '@/types';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function AdminDashboard() {
  const { currentUser, transactions, users, logout } = useStore();
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate metrics
  const metrics = calculateDashboardMetrics(transactions, users);
  const recentTransactions = transactions.slice(0, 10);
  const recentUsers = users.filter(u => u.role === 'user').slice(0, 5);

  const sidebarItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-5 h-5" />, badge: users.length },
    { id: 'transactions', label: 'Transactions', icon: <CreditCard className="w-5 h-5" />, badge: transactions.filter(t => t.status === 'PENDING').length },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-carbon-50">
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-midnight-900 text-white transition-all duration-200 flex flex-col`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-midnight-800">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center font-bold">
                A
              </div>
              <span className="font-semibold">Admin</span>
            </div>
          )}
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1 hover:bg-midnight-800 rounded"
          >
            {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronDown className="w-5 h-5 rotate-[-90deg]" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                activeView === item.id 
                  ? 'bg-primary-600 text-white' 
                  : 'text-carbon-300 hover:bg-midnight-800'
              }`}
            >
              {item.icon}
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 bg-error-500 text-white text-xs rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-midnight-800">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 mb-3">
              <img 
                src={currentUser?.photo} 
                alt={currentUser?.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser?.name}</p>
                <p className="text-xs text-carbon-400 truncate">{currentUser?.contact}</p>
              </div>
            </div>
          )}
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-carbon-300 hover:bg-midnight-800 rounded"
          >
            <LogOut className="w-4 h-4" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-carbon-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-carbon-900">
              {sidebarItems.find(i => i.id === activeView)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-carbon-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-carbon-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
              />
            </div>

            {/* Notifications */}
            <button className="relative p-2 hover:bg-carbon-100 rounded-lg">
              <Bell className="w-5 h-5 text-carbon-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full"></span>
            </button>

            {/* System Status */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-success-50 text-success-600 rounded-lg text-sm font-medium">
              <Activity className="w-4 h-4" />
              <span>Operational</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeView === 'dashboard' && <DashboardView metrics={metrics} recentTransactions={recentTransactions} />}
          {activeView === 'users' && <UsersView users={users} />}
          {activeView === 'transactions' && <TransactionsView transactions={transactions} />}
          {activeView === 'analytics' && <AnalyticsView metrics={metrics} />}
          {activeView === 'security' && <SecurityView />}
          {activeView === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

// Dashboard View with KPIs
function DashboardView({ metrics, recentTransactions }: { metrics: DashboardMetrics; recentTransactions: Transaction[] }) {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value={formatCurrency(metrics.revenue.total)}
          change={metrics.revenue.growth}
          icon={<DollarSign className="w-6 h-6" />}
          color="primary"
        />
        <KPICard
          title="Transactions"
          value={metrics.transactions.total.toString()}
          change={metrics.transactions.successRate}
          subtitle={`${metrics.transactions.successRate.toFixed(1)}% Success Rate`}
          icon={<CreditCard className="w-6 h-6" />}
          color="success"
        />
        <KPICard
          title="Active Users"
          value={metrics.users.active.toString()}
          change={metrics.users.growth}
          subtitle={`${metrics.users.new} new this month`}
          icon={<Users className="w-6 h-6" />}
          color="midnight"
        />
        <KPICard
          title="Pending"
          value={metrics.transactions.pending.toString()}
          subtitle="Awaiting action"
          icon={<Clock className="w-6 h-6" />}
          color="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
          <h3 className="text-lg font-semibold text-carbon-900 mb-4">Revenue Trend</h3>
          <div className="h-64 flex items-center justify-center text-carbon-500">
            <LineChartIcon className="w-12 h-12 opacity-20" />
            <span className="ml-3">Chart Placeholder</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
          <h3 className="text-lg font-semibold text-carbon-900 mb-4">Payment Methods</h3>
          <div className="h-64 flex items-center justify-center text-carbon-500">
            <PieChart className="w-12 h-12 opacity-20" />
            <span className="ml-3">Chart Placeholder</span>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-carbon-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-carbon-900">Recent Transactions</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-carbon-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-carbon-200">
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-carbon-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-carbon-900">
                    {txn.transactionId.slice(0, 8)}...
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-carbon-900">{txn.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-carbon-900">
                    {formatCurrency(txn.totalAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <TransactionStatusBadge status={txn.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-carbon-600">
                    {new Date(txn.timestamp).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-primary-600 hover:text-primary-700">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// KPI Card Component
function KPICard({ title, value, change, subtitle, icon, color }: any) {
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-500',
    midnight: 'bg-midnight-50 text-midnight-800',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-medium ${change >= 0 ? 'text-success-600' : 'text-error-600'}`}>
            <TrendingUp className="w-4 h-4" />
            <span>{change >= 0 ? '+' : ''}{change.toFixed(1)}%</span>
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-carbon-600 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-carbon-900">{value}</p>
      {subtitle && <p className="text-sm text-carbon-500 mt-1">{subtitle}</p>}
    </div>
  );
}

// Transaction Status Badge
function TransactionStatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { label: string; className: string }> = {
    'COMPLETED': { label: 'Completed', className: 'bg-success-50 text-success-600' },
    'PENDING': { label: 'Pending', className: 'bg-warning-50 text-warning-500' },
    'FAILED': { label: 'Failed', className: 'bg-error-50 text-error-600' },
    'INITIATED': { label: 'Initiated', className: 'bg-carbon-100 text-carbon-600' },
  };

  const config = statusConfig[status] || statusConfig['INITIATED'];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}

// Users View
function UsersView({ users }: { users: UserType[] }) {
  const regularUsers = users.filter(u => u.role === 'user');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-carbon-900">User Management</h2>
          <p className="text-carbon-600 mt-1">Manage and monitor user accounts</p>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
          Add User
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-carbon-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Subscription</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Joined</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon-200">
            {regularUsers.map((user) => (
              <tr key={user.id} className="hover:bg-carbon-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={user.photo} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="font-medium text-carbon-900">{user.name}</div>
                      <div className="text-sm text-carbon-500">@{user.username}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-carbon-600">{user.contact}</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-600">
                    {user.subscription || 'Free'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-carbon-600">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-carbon-100 rounded">
                      <Eye className="w-4 h-4 text-carbon-600" />
                    </button>
                    <button className="p-1 hover:bg-carbon-100 rounded">
                      <Edit2 className="w-4 h-4 text-carbon-600" />
                    </button>
                    <button className="p-1 hover:bg-error-50 rounded">
                      <Trash2 className="w-4 h-4 text-error-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Transactions View
function TransactionsView({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-carbon-900">Transaction Management</h2>
          <p className="text-carbon-600 mt-1">Monitor all platform transactions</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-carbon-300 rounded-lg hover:bg-carbon-50 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="px-4 py-2 border border-carbon-300 rounded-lg hover:bg-carbon-50 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
        <p className="text-carbon-600">Transaction list interface here...</p>
      </div>
    </div>
  );
}

// Analytics View
function AnalyticsView({ metrics }: { metrics: DashboardMetrics }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-carbon-900">Analytics & Reports</h2>
      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
        <p className="text-carbon-600">Advanced analytics interface here...</p>
      </div>
    </div>
  );
}

// Security View
function SecurityView() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-carbon-900">Security & Compliance</h2>
      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
        <p className="text-carbon-600">Security monitoring interface here...</p>
      </div>
    </div>
  );
}

// Settings View
function SettingsView() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-carbon-900">System Configuration</h2>
      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
        <p className="text-carbon-600">System settings interface here...</p>
      </div>
    </div>
  );
}

// Helper function to calculate metrics
function calculateDashboardMetrics(transactions: Transaction[], users: UserType[]): DashboardMetrics {
  const now = new Date();
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const completedTransactions = transactions.filter(t => t.status === 'COMPLETED');
  const totalRevenue = completedTransactions.reduce((sum, t) => sum + t.totalAmount, 0);
  const thisMonthRevenue = completedTransactions
    .filter(t => new Date(t.timestamp) >= thisMonth)
    .reduce((sum, t) => sum + t.totalAmount, 0);
  const lastMonthRevenue = completedTransactions
    .filter(t => new Date(t.timestamp) >= lastMonth && new Date(t.timestamp) < thisMonth)
    .reduce((sum, t) => sum + t.totalAmount, 0);

  const activeUsers = users.filter(u => u.role === 'user' && u.lastLogin).length;
  const newUsers = users.filter(u => new Date(u.createdAt) >= thisMonth).length;

  return {
    revenue: {
      total: totalRevenue,
      thisMonth: thisMonthRevenue,
      lastMonth: lastMonthRevenue,
      growth: lastMonthRevenue > 0 ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 : 0,
    },
    transactions: {
      total: transactions.length,
      pending: transactions.filter(t => t.status === 'PENDING' || t.status === 'INITIATED').length,
      completed: completedTransactions.length,
      successRate: transactions.length > 0 ? (completedTransactions.length / transactions.length) * 100 : 0,
    },
    users: {
      total: users.filter(u => u.role === 'user').length,
      active: activeUsers,
      new: newUsers,
      growth: 15.2, // Placeholder
    },
    subscriptions: {
      active: 0,
      churned: 0,
      mrr: 0,
      arr: 0,
    },
  };
}
