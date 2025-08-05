import React, { useState } from 'react';
import { DollarSign, FileText, Calendar, Shield, AlertTriangle } from 'lucide-react';

export const RequestForm: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('medium');
  const [repaymentPlan, setRepaymentPlan] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log({ amount, reason, description, urgency, repaymentPlan });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Request Financial Assistance</h2>
          <p className="text-gray-600 mt-2">Fill out the form below to request help from the community. Be honest and specific about your needs.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount Needed *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign size={18} className="text-gray-400" />
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for Assistance *
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            >
              <option value="">Select a reason</option>
              <option value="medical">Medical Emergency</option>
              <option value="rent">Rent/Housing</option>
              <option value="utilities">Utilities</option>
              <option value="food">Food/Groceries</option>
              <option value="transportation">Transportation</option>
              <option value="education">Education</option>
              <option value="emergency">General Emergency</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 pointer-events-none">
                <FileText size={18} className="text-gray-400" />
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                placeholder="Please provide specific details about your situation and why you need assistance..."
                required
              />
            </div>
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Urgency Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'low', label: 'Low', desc: 'Within a week', color: 'border-green-300 bg-green-50' },
                { value: 'medium', label: 'Medium', desc: 'Within 3 days', color: 'border-yellow-300 bg-yellow-50' },
                { value: 'high', label: 'High', desc: 'Within 24 hours', color: 'border-red-300 bg-red-50' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`relative flex flex-col p-3 border-2 rounded-lg cursor-pointer transition-all ${
                    urgency === option.value
                      ? `${option.color} border-opacity-100`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value={option.value}
                    checked={urgency === option.value}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="sr-only"
                  />
                  <span className="font-medium text-gray-900">{option.label}</span>
                  <span className="text-xs text-gray-600">{option.desc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Repayment Plan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Repayment Plan (Optional)
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 pointer-events-none">
                <Calendar size={18} className="text-gray-400" />
              </div>
              <textarea
                value={repaymentPlan}
                onChange={(e) => setRepaymentPlan(e.target.value)}
                rows={3}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                placeholder="If applicable, describe how and when you plan to repay the assistance..."
              />
            </div>
          </div>

          {/* Trust & Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Shield size={20} className="text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Trust & Security</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Your request will be reviewed for authenticity. Providing false information may result in account suspension.
                </p>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle size={20} className="text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-900">Important Notice</h4>
                <p className="text-sm text-amber-700 mt-1">
                  Only request assistance for genuine needs. Misuse of this platform affects the entire community.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Submit Request
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Save Draft
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};