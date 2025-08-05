import React, { useState } from 'react';
import { Shield, Star, Award, MapPin, Calendar, Edit3, Camera, Verified, TrendingUp } from 'lucide-react';

export const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Thabo Mthembu',
    location: 'Johannesburg, South Africa',
    joinDate: 'January 2024',
    bio: 'Passionate about community savings and helping others achieve their financial goals. I believe in the power of collective saving.',
    phone: '+27 82 123 4567',
    email: 'thabo.mthembu@email.com'
  });

  const stats = [
    { label: 'Groups Joined', value: '5', icon: Award },
    { label: 'Total Contributed', value: 'R12,500', icon: TrendingUp },
    { label: 'Trust Score', value: '4.8', icon: Shield },
    { label: 'Completion Rate', value: '100%', icon: Verified },
  ];

  const groupHistory = [
    { name: 'Weekend Warriors', status: 'completed', contributed: 'R2,000', received: 'R2,000', rounds: 4 },
    { name: 'Monthly Savers', status: 'active', contributed: 'R6,000', received: 'R6,000', rounds: 6 },
    { name: 'Quick Cash', status: 'active', contributed: 'R1,600', received: 'R0', rounds: 8 },
    { name: 'Student Circle', status: 'completed', contributed: 'R1,500', received: 'R1,500', rounds: 5 },
  ];

  const verifications = [
    { type: 'Identity Document', status: 'verified', date: 'January 15, 2024' },
    { type: 'Phone Number', status: 'verified', date: 'January 15, 2024' },
    { type: 'Email Address', status: 'verified', date: 'January 15, 2024' },
    { type: 'Bank Account', status: 'verified', date: 'January 20, 2024' },
    { type: 'Proof of Income', status: 'pending', date: 'Pending verification' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-green-500 to-green-600"></div>
        <div className="px-6 pb-6">
          <div className="flex items-start justify-between -mt-16">
            <div className="flex items-end space-x-4">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full border-4 border-white flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">TM</span>
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                  <Camera size={14} />
                </button>
              </div>
              <div className="mt-4">
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
                  <Shield size={20} className="text-green-500" />
                </div>
                <div className="flex items-center space-x-2 text-gray-600 mt-1">
                  <MapPin size={16} />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 mt-1">
                  <Calendar size={16} />
                  <span>Member since {profile.joinDate}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="mt-4 flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Edit3 size={16} />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          <div className="mt-6">
            <p className="text-gray-700">{profile.bio}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Verification Status */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Verification Status</h3>
            <p className="text-gray-600 mt-1">Verified accounts build trust and unlock more features</p>
          </div>
          <div className="p-6 space-y-4">
            {verifications.map((verification, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    verification.status === 'verified' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{verification.type}</p>
                    <p className="text-sm text-gray-600">{verification.date}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  verification.status === 'verified' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {verification.status === 'verified' ? 'Verified' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Group History */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Group History</h3>
          </div>
          <div className="p-6 space-y-4">
            {groupHistory.map((group, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    group.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{group.name}</p>
                    <p className="text-sm text-gray-600">
                      {group.rounds} rounds • {group.status}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {group.contributed} contributed
                  </p>
                  <p className="text-sm text-gray-600">
                    {group.received} received
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Edit Profile</h3>
          </div>
          <form className="p-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({...profile, location: e.target.value})}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                rows={3}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};