import React from 'react';
import { Users, DollarSign, Calendar, TrendingUp, Clock, ArrowRight, AlertCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Groups', value: '3', icon: Users, color: 'bg-blue-50 text-blue-600', border: 'border-blue-200' },
    { label: 'Total Contributed', value: 'R2,500', icon: DollarSign, color: 'bg-green-50 text-green-600', border: 'border-green-200' },
    { label: 'Next Payout', value: 'R2,000', icon: TrendingUp, color: 'bg-purple-50 text-purple-600', border: 'border-purple-200' },
    { label: 'Days to Deadline', value: '3', icon: Clock, color: 'bg-orange-50 text-orange-600', border: 'border-orange-200' },
  ];

  const upcomingPayments = [
    { group: 'Weekend Warriors', amount: 'R500', deadline: 'Friday 18:00', status: 'pending', daysLeft: 3 },
    { group: 'Monthly Savers', amount: 'R1,000', deadline: 'Next Friday 18:00', status: 'pending', daysLeft: 10 },
    { group: 'Quick Cash', amount: 'R200', deadline: 'Tomorrow 18:00', status: 'urgent', daysLeft: 1 },
  ];

  const recentActivity = [
    { type: 'received', group: 'Weekend Warriors', amount: 'R2,000', date: '2 weeks ago', round: 'Round 3' },
    { type: 'contributed', group: 'Monthly Savers', amount: 'R1,000', date: '1 week ago', round: 'Round 2' },
    { type: 'contributed', group: 'Quick Cash', amount: 'R200', date: '3 days ago', round: 'Round 8' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Thabo!</h2>
        <p className="text-green-100 mb-4">You're part of 3 active savings groups. Keep up the great work!</p>
        <div className="flex items-center space-x-2">
          <TrendingUp size={16} />
          <span className="text-sm">R4,500 saved this month</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`bg-white p-6 rounded-lg border ${stat.border} shadow-sm hover:shadow-md transition-shadow`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Payments */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Payments</h3>
              <button className="text-green-600 hover:text-green-700 flex items-center space-x-1 text-sm font-medium">
                <span>View all</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingPayments.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    payment.status === 'urgent' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{payment.group}</p>
                    <p className="text-sm text-gray-600">{payment.deadline}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{payment.amount}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    payment.status === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {payment.daysLeft} day{payment.daysLeft !== 1 ? 's' : ''} left
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
              <button className="text-green-600 hover:text-green-700 flex items-center space-x-1 text-sm font-medium">
                <span>View all</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === 'received' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {activity.type === 'received' ? '↓' : '↑'}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {activity.type === 'received' ? 'Received from' : 'Contributed to'} {activity.group}
                    </p>
                    <p className="text-sm text-gray-600">{activity.round} • {activity.date}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-900">{activity.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle size={20} className="text-amber-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-amber-900">Payment Reminder</h4>
            <p className="text-sm text-amber-700 mt-1">
              You have 3 payments due this Friday by 18:00. Make sure to contribute on time to maintain your group standing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};