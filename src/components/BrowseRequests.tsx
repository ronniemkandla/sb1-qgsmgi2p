import React, { useState } from 'react';
import { Search, Filter, Shield, Clock, MapPin, Heart, MessageCircle } from 'lucide-react';

export const BrowseRequests: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const requests = [
    {
      id: 1,
      name: 'Sarah M.',
      avatar: 'SM',
      amount: '$150',
      reason: 'Emergency car repair',
      category: 'transportation',
      description: 'My car broke down and I need it to get to work. Single mom with two kids, struggling to make ends meet.',
      urgency: 'high',
      verified: true,
      location: 'Seattle, WA',
      timeAgo: '2h ago',
      responses: 3,
      funded: 0,
      trustScore: 4.8
    },
    {
      id: 2,
      name: 'Mike D.',
      avatar: 'MD',
      amount: '$75',
      reason: 'Groceries for family',
      category: 'food',
      description: 'Lost my job last week and need help feeding my family until I can find new employment.',
      urgency: 'medium',
      verified: true,
      location: 'Portland, OR',
      timeAgo: '4h ago',
      responses: 1,
      funded: 25,
      trustScore: 4.6
    },
    {
      id: 3,
      name: 'Lisa K.',
      avatar: 'LK',
      amount: '$200',
      reason: 'Medical prescription',
      category: 'medical',
      description: 'Need medication for my diabetes but insurance won\'t cover it this month due to a processing error.',
      urgency: 'high',
      verified: false,
      location: 'Denver, CO',
      timeAgo: '6h ago',
      responses: 0,
      funded: 0,
      trustScore: 4.2
    },
    {
      id: 4,
      name: 'James W.',
      avatar: 'JW',
      amount: '$300',
      reason: 'Rent assistance',
      category: 'rent',
      description: 'Behind on rent due to unexpected medical bills. Risk of eviction if I can\'t pay by Friday.',
      urgency: 'high',
      verified: true,
      location: 'Austin, TX',
      timeAgo: '8h ago',
      responses: 5,
      funded: 60,
      trustScore: 4.9
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'medical', label: 'Medical' },
    { value: 'rent', label: 'Housing' },
    { value: 'food', label: 'Food' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'education', label: 'Education' },
    { value: 'emergency', label: 'Emergency' }
  ];

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || request.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Browse Assistance Requests</h2>
        <p className="text-gray-600">Help someone in need. Every contribution makes a difference.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search requests..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter size={18} className="text-gray-400" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors appearance-none"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="recent">Most Recent</option>
            <option value="urgent">Most Urgent</option>
            <option value="amount">Amount (Low to High)</option>
            <option value="trust">Highest Trust Score</option>
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>{filteredRequests.length} requests found</span>
          <span>Total needed: ${filteredRequests.reduce((sum, req) => sum + parseInt(req.amount.slice(1)), 0)}</span>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="p-6 pb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">{request.avatar}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{request.name}</h3>
                      {request.verified && (
                        <Shield size={16} className="text-green-500" />
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin size={14} />
                      <span>{request.location}</span>
                      <span>•</span>
                      <span>{request.timeAgo}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">{request.amount}</p>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <span>Trust: {request.trustScore}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.floor(request.trustScore) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Urgency and Category */}
              <div className="flex items-center space-x-2 mb-3">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  request.urgency === 'high' ? 'bg-red-100 text-red-700' : 
                  request.urgency === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                  'bg-green-100 text-green-700'
                }`}>
                  <Clock size={12} className="mr-1" />
                  {request.urgency} priority
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                  {request.reason}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4">{request.description}</p>

              {/* Progress Bar */}
              {request.funded > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Funded</span>
                    <span>{request.funded}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${request.funded}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center space-x-1">
                    <Heart size={14} />
                    <span>{request.responses} responses</span>
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                    <MessageCircle size={16} />
                    <span>Message</span>
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium">
                    Help Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No requests found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or check back later for new requests.</p>
        </div>
      )}
    </div>
  );
};