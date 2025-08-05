import React, { useState } from 'react';
import { CreditCard, Calendar, Clock, CheckCircle, AlertCircle, DollarSign, Filter } from 'lucide-react';

export const Payments: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const upcomingPayments = [
    {
      id: 1,
      group: 'Weekend Warriors',
      amount: 500,
      dueDate: '2024-01-26',
      dueTime: '18:00',
      status: 'pending',
      daysLeft: 3,
      recipient: 'Sarah M.',
      round: 3
    },
    {
      id: 2,
      group: 'Monthly Savers',
      amount: 1000,
      dueDate: '2024-02-02',
      dueTime: '18:00',
      status: 'pending',
      daysLeft: 10,
      recipient: 'You',
      round: 2
    },
    {
      id: 3,
      group: 'Quick Cash',
      amount: 200,
      dueDate: '2024-01-24',
      dueTime: '18:00',
      status: 'urgent',
      daysLeft: 1,
      recipient: 'Mike D.',
      round: 8
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      group: 'Weekend Warriors',
      amount: 500,
      date: '2024-01-19',
      type: 'contribution',
      status: 'completed',
      recipient: 'Lisa K.',
      round: 2
    },
    {
      id: 2,
      group: 'Monthly Savers',
      amount: 6000,
      date: '2024-01-15',
      type: 'received',
      status: 'completed',
      recipient: 'You',
      round: 1
    },
    {
      id: 3,
      group: 'Quick Cash',
      amount: 200,
      date: '2024-01-12',
      type: 'contribution',
      status: 'completed',
      recipient: 'John D.',
      round: 7
    },
    {
      id: 4,
      group: 'Student Circle',
      amount: 300,
      date: '2024-01-05',
      type: 'contribution',
      status: 'completed',
      recipient: 'Anna S.',
      round: 5
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'urgent': return 'bg-red-100 text-red-700';
      case 'failed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle size={16} className="text-green-500" />;
      case 'urgent': return <AlertCircle size={16} className="text-red-500" />;
      default: return <Clock size={16} className="text-yellow-500" />;
    }
  };

  const filteredHistory = paymentHistory.filter(payment => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'contributions') return payment.type === 'contribution';
    if (selectedFilter === 'received') return payment.type === 'received';
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Payments</h2>
        <p className="text-gray-600">Manage your contributions and track payment history</p>
      </div>

      {/* Upcoming Payments */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Payments</h3>
          <p className="text-gray-600 mt-1">Don't miss your payment deadlines</p>
        </div>
        <div className="p-6 space-y-4">
          {upcomingPayments.map((payment) => (
            <div key={payment.id} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    payment.status === 'urgent' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{payment.group}</h4>
                    <p className="text-sm text-gray-600">Round {payment.round} • Recipient: {payment.recipient}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">R{payment.amount}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                    {payment.daysLeft} day{payment.daysLeft !== 1 ? 's' : ''} left
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar size={14} />
                  <span>Due: {payment.dueDate} at {payment.dueTime}</span>
                </div>
                <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  payment.status === 'urgent' 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}>
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
            <button className="text-green-600 hover:text-green-700 text-sm font-medium">
              Add New
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">FNB Cheque Account</p>
                  <p className="text-sm text-gray-600">****1234 • Primary</p>
                </div>
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Capitec Savings</p>
                  <p className="text-sm text-gray-600">****5678</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Payment History</h3>
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="all">All Transactions</option>
                <option value="contributions">Contributions</option>
                <option value="received">Received</option>
              </select>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredHistory.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(payment.status)}
                  <div>
                    <p className="font-medium text-gray-900">{payment.group}</p>
                    <p className="text-sm text-gray-600">
                      Round {payment.round} • {payment.type === 'received' ? 'Received from group' : `Paid to ${payment.recipient}`}
                    </p>
                    <p className="text-xs text-gray-500">{payment.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    payment.type === 'received' ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {payment.type === 'received' ? '+' : '-'}R{payment.amount}
                  </p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Contributed</p>
              <p className="text-2xl font-bold text-gray-900">R12,500</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <DollarSign size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Received</p>
              <p className="text-2xl font-bold text-gray-900">R9,500</p>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <CheckCircle size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-900">R1,700</p>
            </div>
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
              <Clock size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};