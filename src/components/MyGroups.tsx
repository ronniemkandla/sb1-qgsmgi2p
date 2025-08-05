import React from 'react';
import { Users, Calendar, DollarSign, Clock, Crown, User, CheckCircle } from 'lucide-react';

export const MyGroups: React.FC = () => {
  const groups = [
    {
      id: 1,
      name: 'Weekend Warriors',
      members: 4,
      contribution: 500,
      frequency: 'Weekly',
      nextPayment: 'Friday 18:00',
      currentRound: 3,
      totalRounds: 4,
      nextRecipient: 'Sarah M.',
      myPosition: 4,
      status: 'active',
      daysLeft: 3,
      totalPool: 2000,
      myTurn: false
    },
    {
      id: 2,
      name: 'Monthly Savers',
      members: 6,
      contribution: 1000,
      frequency: 'Monthly',
      nextPayment: 'Next Friday 18:00',
      currentRound: 2,
      totalRounds: 6,
      nextRecipient: 'You',
      myPosition: 2,
      status: 'active',
      daysLeft: 10,
      totalPool: 6000,
      myTurn: true
    },
    {
      id: 3,
      name: 'Quick Cash',
      members: 8,
      contribution: 200,
      frequency: 'Weekly',
      nextPayment: 'Tomorrow 18:00',
      currentRound: 8,
      totalRounds: 8,
      nextRecipient: 'Mike D.',
      myPosition: 5,
      status: 'ending',
      daysLeft: 1,
      totalPool: 1600,
      myTurn: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'ending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Savings Groups</h2>
        <p className="text-gray-600">Manage your active rotational savings groups</p>
      </div>

      <div className="grid gap-6">
        {groups.map((group) => (
          <div key={group.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{group.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(group.status)}`}>
                      {group.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center space-x-1">
                      <Users size={14} />
                      <span>{group.members} members</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <DollarSign size={14} />
                      <span>R{group.contribution} {group.frequency.toLowerCase()}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>Round {group.currentRound} of {group.totalRounds}</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">R{group.totalPool}</p>
                  <p className="text-sm text-gray-600">Total Pool</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Group Progress</span>
                  <span>{group.currentRound}/{group.totalRounds} rounds</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(group.currentRound / group.totalRounds) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Next Payment Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Next Payment Due</p>
                    <p className="text-sm text-gray-600">{group.nextPayment}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">R{group.contribution}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      group.daysLeft <= 1 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {group.daysLeft} day{group.daysLeft !== 1 ? 's' : ''} left
                    </span>
                  </div>
                </div>
              </div>

              {/* Recipient Info */}
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg mb-4">
                <div className="flex items-center space-x-3">
                  {group.myTurn ? (
                    <Crown size={20} className="text-yellow-500" />
                  ) : (
                    <User size={20} className="text-blue-600" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">
                      {group.myTurn ? 'Your turn to receive!' : `Next recipient: ${group.nextRecipient}`}
                    </p>
                    <p className="text-sm text-gray-600">
                      {group.myTurn ? `You'll receive R${group.totalPool} this round` : 'You are position ' + group.myPosition + ' in queue'}
                    </p>
                  </div>
                </div>
                {group.myTurn && (
                  <CheckCircle size={24} className="text-green-500" />
                )}
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Make Payment
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  View Details
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Chat
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No groups yet</h3>
          <p className="text-gray-600 mb-4">Join or create your first savings group to get started</p>
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Browse Groups
          </button>
        </div>
      )}
    </div>
  );
};