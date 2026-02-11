/**
 * User Dashboard - Productivity Workspace
 * Production-Grade User Interface
 * 
 * Features:
 * - Personal dashboard with key metrics
 * - Subscription management
 * - Transaction history
 * - Profile & avatar management
 * - Clean, focused efficiency
 */

import React, { useState } from 'react';
import {
  User, CreditCard, Bell, Settings, LogOut, Home,
  FileText, Star, TrendingUp, Calendar, Download,
  ChevronRight, CheckCircle, Clock, AlertCircle,
  Upload, Camera, X
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/services/payment.service';
import type { Transaction, SubscriptionPlan } from '@/types';

export function UserDashboard() {
  const { currentUser, getUserTransactions, getUserBookings, logout } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const transactions = getUserTransactions();
  const bookings = getUserBookings();
  const activeBooking = bookings.find(b => b.status === 'approved' || b.status === 'dp_paid');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Home className="w-4 h-4" /> },
    { id: 'subscription', label: 'Subscription', icon: <Star className="w-4 h-4" /> },
    { id: 'transactions', label: 'Transactions', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  ];

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-carbon-50">
      {/* Header */}
      <header className="bg-white border-b border-carbon-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold">
                K
              </div>
              <span className="text-lg font-semibold text-carbon-900">KostApp</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-carbon-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-carbon-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full"></span>
              </button>

              <div className="flex items-center gap-3 pl-4 border-l border-carbon-200">
                <img 
                  src={currentUser?.photo} 
                  alt={currentUser?.name}
                  className="w-8 h-8 rounded-full"
                />
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-carbon-900">{currentUser?.name}</p>
                  <p className="text-xs text-carbon-500">{currentUser?.subscription || 'Free Plan'}</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="p-2 hover:bg-carbon-100 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-carbon-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-carbon-600 hover:bg-carbon-100 border border-carbon-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        {activeTab === 'overview' && <OverviewTab transactions={transactions} activeBooking={activeBooking} />}
        {activeTab === 'subscription' && <SubscriptionTab currentPlan={currentUser?.subscription} />}
        {activeTab === 'transactions' && <TransactionsTab transactions={transactions} />}
        {activeTab === 'profile' && (
          <ProfileTab 
            user={currentUser} 
            avatarPreview={avatarPreview}
            onAvatarUpload={handleAvatarUpload}
            isUploading={isUploadingAvatar}
          />
        )}
      </div>
    </div>
  );
}

// Overview Tab
function OverviewTab({ transactions, activeBooking }: any) {
  const completedTransactions = transactions.filter((t: Transaction) => t.status === 'COMPLETED');
  const totalSpent = completedTransactions.reduce((sum: number, t: Transaction) => sum + t.totalAmount, 0);
  const pendingCount = transactions.filter((t: Transaction) => t.status === 'PENDING' || t.status === 'INITIATED').length;

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Spent"
          value={formatCurrency(totalSpent)}
          icon={<TrendingUp className="w-6 h-6" />}
          color="primary"
        />
        <StatCard
          title="Active Bookings"
          value={activeBooking ? '1' : '0'}
          icon={<CheckCircle className="w-6 h-6" />}
          color="success"
        />
        <StatCard
          title="Pending Payments"
          value={pendingCount.toString()}
          icon={<Clock className="w-6 h-6" />}
          color="warning"
        />
      </div>

      {/* Active Booking */}
      {activeBooking && (
        <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
          <h3 className="text-lg font-semibold text-carbon-900 mb-4">Active Rental</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-carbon-600">Property</span>
              <span className="font-medium text-carbon-900">{activeBooking.kostName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-carbon-600">Period</span>
              <span className="font-medium text-carbon-900">
                {new Date(activeBooking.startDate).toLocaleDateString()} - {new Date(activeBooking.endDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-carbon-600">Status</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-50 text-success-600">
                Active
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-carbon-200">
          <h3 className="text-lg font-semibold text-carbon-900">Recent Activity</h3>
        </div>
        <div className="divide-y divide-carbon-200">
          {transactions.slice(0, 5).map((txn: Transaction) => (
            <div key={txn.id} className="px-6 py-4 hover:bg-carbon-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-carbon-900">{txn.kostName}</p>
                  <p className="text-sm text-carbon-500 mt-1">
                    {new Date(txn.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-carbon-900">{formatCurrency(txn.totalAmount)}</p>
                  <TransactionStatusBadge status={txn.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Subscription Tab
function SubscriptionTab({ currentPlan }: { currentPlan?: SubscriptionPlan }) {
  const plans: Array<{
    id: SubscriptionPlan;
    name: string;
    price: number;
    features: string[];
    popular?: boolean;
  }> = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      features: ['3 bookings per month', 'Basic support', 'Standard listings'],
    },
    {
      id: 'basic',
      name: 'Basic',
      price: 99000,
      features: ['10 bookings per month', 'Priority support', 'Featured listings', 'Booking history'],
      popular: true,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 199000,
      features: ['Unlimited bookings', '24/7 Premium support', 'Advanced analytics', 'Custom reports', 'API access'],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-carbon-900">Subscription Plans</h2>
        <p className="text-carbon-600 mt-1">Choose the plan that fits your needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white rounded-xl shadow-sm border-2 p-6 ${
              plan.popular ? 'border-primary-500' : 'border-carbon-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                  Popular
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-carbon-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-bold text-carbon-900">
                  {formatCurrency(plan.price)}
                </span>
                <span className="text-carbon-500">/month</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-carbon-600">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                currentPlan === plan.id
                  ? 'bg-carbon-100 text-carbon-600 cursor-default'
                  : plan.popular
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-carbon-900 text-white hover:bg-carbon-800'
              }`}
              disabled={currentPlan === plan.id}
            >
              {currentPlan === plan.id ? 'Current Plan' : 'Upgrade Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Transactions Tab
function TransactionsTab({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-carbon-900">Transaction History</h2>
          <p className="text-carbon-600 mt-1">View all your transactions</p>
        </div>
        <button className="px-4 py-2 border border-carbon-300 rounded-lg hover:bg-carbon-50 transition-colors flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-carbon-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-carbon-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Property</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-carbon-600 uppercase">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon-200">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-carbon-50">
                <td className="px-6 py-4 text-sm text-carbon-600">
                  {new Date(txn.timestamp).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-carbon-900">{txn.kostName}</td>
                <td className="px-6 py-4 text-sm font-semibold text-carbon-900">
                  {formatCurrency(txn.totalAmount)}
                </td>
                <td className="px-6 py-4">
                  <TransactionStatusBadge status={txn.status} />
                </td>
                <td className="px-6 py-4">
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Profile Tab with Avatar Upload
function ProfileTab({ user, avatarPreview, onAvatarUpload, isUploading }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-carbon-900">Profile Settings</h2>
        <p className="text-carbon-600 mt-1">Manage your account information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Section */}
        <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
          <h3 className="text-lg font-semibold text-carbon-900 mb-4">Profile Picture</h3>
          
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img 
                src={avatarPreview || user?.photo} 
                alt={user?.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-carbon-100"
              />
              {isUploading && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            <div className="flex gap-2 w-full">
              <label className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={onAvatarUpload}
                  className="hidden"
                />
                <div className="px-4 py-2 bg-carbon-900 text-white rounded-lg hover:bg-carbon-800 transition-colors text-center cursor-pointer flex items-center justify-center gap-2">
                  <Camera className="w-4 h-4" />
                  <span>Upload</span>
                </div>
              </label>
              {avatarPreview && (
                <button className="px-4 py-2 border border-carbon-300 rounded-lg hover:bg-carbon-50 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-carbon-500 text-center">
              JPG, PNG or GIF. Max size 2MB.
            </p>
          </div>
        </div>

        {/* Profile Information */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
          <h3 className="text-lg font-semibold text-carbon-900 mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-carbon-700 mb-1">Full Name</label>
              <input
                type="text"
                value={user?.name || ''}
                className="w-full px-4 py-2 border border-carbon-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-carbon-700 mb-1">Username</label>
              <input
                type="text"
                value={user?.username || ''}
                className="w-full px-4 py-2 border border-carbon-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-carbon-700 mb-1">Email / Phone</label>
              <input
                type="text"
                value={user?.contact || ''}
                className="w-full px-4 py-2 border border-carbon-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-carbon-700 mb-1">NIK (Optional)</label>
              <input
                type="text"
                value={user?.nik || ''}
                placeholder="National ID Number"
                className="w-full px-4 py-2 border border-carbon-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-carbon-700 mb-1">Address (Optional)</label>
              <textarea
                value={user?.address || ''}
                rows={3}
                className="w-full px-4 py-2 border border-carbon-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Save Changes
              </button>
              <button className="px-6 py-2 border border-carbon-300 rounded-lg hover:bg-carbon-50 transition-colors font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, icon, color }: any) {
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-500',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-carbon-200 p-6">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <h3 className="text-sm font-medium text-carbon-600 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-carbon-900">{value}</p>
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
