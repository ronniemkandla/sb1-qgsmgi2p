import React, { useState } from 'react';
import { Search, Users, DollarSign, Calendar, Clock, Shield, Star } from 'lucide-react';

export const JoinGroup: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFrequency, setSelectedFrequency] = useState('all');
  const [selectedAmount, setSelectedAmount] = useState('all');

  const availableGroups = [
    {
      id: 1,
      name: 'Young Professionals',
      description: 'A group for working professionals looking to save for goals',
      members: 3,
      maxMembers: 6,
      contribution: 1500,
      frequency: 'Monthly',
      startDate: '2024-02-01',
      adminName: 'Sarah K.',
      adminRating: 4.8,
      requirements: ['Verified ID', 'Proof of income'],
      status: 'recruiting'
    },
    {
      id: 2,
      name: 'Weekend Savers',
      description: 'Perfect for those who get paid weekly and want to save consistently',
      members: 2,
      maxMembers: 4,
      contribution: 500,
      frequency: 'Weekly',
      startDate: '2024-01-15',
      adminName: 'Mike T.',
      adminRating: 4.9,
      requirements: ['Verified ID', 'Bank account'],
      status: 'recruiting'
    },
    {
      id: 3,
      name: 'Emergency Fund Circle',
      description: 'Building emergency funds together, one contribution at a time',
      members: 7,
      maxMembers: 8,
      contribution: 800,
      frequency: 'Bi-weekly',
      startDate: '2024-01-08',
      adminName: 'Lisa M.',
      adminRating: 4.7,
      requirements: ['Verified ID', 'Credit check'],
      status: 'almost-full'
    },
    {
      id: 4,
      name: 'Student Savers',
      description: 'University students helping each other save for textbooks and expenses',
      members: 4,
      maxMembers: 5,
      contribution: 300,
      frequency: 'Monthly',
      startDate: '2024-02-15',
      adminName: 'John D.',
      adminRating: 4.6,
      requirements: ['Student ID', 'Verified ID'],
      status: 'almost-full'
    }
  ];

  const frequencies = [
    { value: 'all', label: 'All Frequencies' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'bi-weekly', label: 'Bi-weekly' },
    { value: 'monthly', label: 'Monthly' }
  ];

  const amounts = [
    { value: 'all', label: 'All Amounts' },
    { value: '0-500', label: 'R0 - R500' },
    { value: '501-1000', label: 'R501 - R1000' },
    { value: '1001+', label: 'R1001+' }
  ];

  const filteredGroups = availableGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFrequency = selectedFrequency === 'all' || 
                           group.frequency.toLowerCase() === selectedFrequency;
    
    let matchesAmount = true;
    if (selectedAmount !== 'all') {
      const amount = group.contribution;
      switch (selectedAmount) {
        case '0-500':
          matchesAmount = amount <= 500;
          break;
        case '501-1000':
          matchesAmount = amount > 500 && amount <= 1000;
          break;
        case '1001+':
          matchesAmount = amount > 1000;
          break;
      }
    }
    
    return matchesSearch && matchesFrequency && matchesAmount;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'recruiting': return 'bg-green-100 text-green-700';
      case 'almost-full': return 'bg-yellow-100 text-yellow-700';
      case 'full': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'recruiting': return 'Open';
      case 'almost-full': return 'Almost Full';
      case 'full': return 'Full';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Join a Savings Group</h2>
        <p className="text-gray-600">Find and join a rotational savings group that matches your goals</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search groups..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
          </div>

          <select
            value={selectedFrequency}
            onChange={(e) => setSelectedFrequency(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
          >
            {frequencies.map(freq => (
              <option key={freq.value} value={freq.value}>{freq.label}</option>
            ))}
          </select>

          <select
            value={selectedAmount}
            onChange={(e) => setSelectedAmount(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
          >
            {amounts.map(amount => (
              <option key={amount.value} value={amount.value}>{amount.label}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          {filteredGroups.length} group{filteredGroups.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(group.status)}`}>
                      {getStatusText(group.status)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{group.description}</p>
                </div>
              </div>

              {/* Group Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users size={16} />
                  <span>{group.members}/{group.maxMembers} members</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <DollarSign size={16} />
                  <span>R{group.contribution}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>{group.frequency}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock size={16} />
                  <span>Starts {group.startDate}</span>
                </div>
              </div>

              {/* Admin Info */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
                <div className="flex items-center space-x-2">
                  <Shield size={16} className="text-green-500" />
                  <span className="text-sm font-medium text-gray-900">Admin: {group.adminName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star size={14} className="text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{group.adminRating}</span>
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2">Requirements:</p>
                <div className="flex flex-wrap gap-2">
                  {group.requirements.map((req, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Group Capacity</span>
                  <span>{group.members}/{group.maxMembers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button 
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    group.status === 'full' 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                  disabled={group.status === 'full'}
                >
                  {group.status === 'full' ? 'Group Full' : 'Request to Join'}
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredGroups.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No groups found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria or create a new group</p>
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Create New Group
          </button>
        </div>
      )}
    </div>
  );
};