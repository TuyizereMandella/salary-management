'use client';

import { useState } from 'react';
import { userSalaryApi, UserSalary } from '../lib/api';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    salary_local: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await userSalaryApi.create({
        name: formData.name,
        email: formData.email,
        salary_local: parseFloat(formData.salary_local),
        commission: 500, // Default commission
      });

      if (response.success) {
        setMessage({ type: 'success', text: response.message || 'Salary information submitted successfully!' });
        setFormData({ name: '', email: '', salary_local: '' });
      } else {
        setMessage({ type: 'error', text: response.message || 'An error occurred' });
      }
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'An error occurred while submitting the form' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Salary Information Form
          </h1>
          <p className="text-gray-600">
            Submit your salary information. If your email already exists, your record will be updated.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label htmlFor="salary_local" className="block text-sm font-medium text-gray-700 mb-2">
                Salary (Local Currency)
              </label>
              <input
                type="number"
                id="salary_local"
                name="salary_local"
                value={formData.salary_local}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                placeholder="Enter your salary amount"
              />
            </div>

            {message && (
              <div className={`p-4 rounded-md ${
                message.type === 'success' 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Submitting...' : 'Submit Salary Information'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/admin"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Admin Panel →
            </a>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-12 text-center">
        <p className="text-gray-600 text-sm">
          Made with ❤️ by Mandella Tuyizere
        </p>
        <p className="text-gray-500 text-xs mt-1">
          willaaa269@gmail.com
        </p>
      </footer>
    </div>
  );
} 