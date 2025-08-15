'use client';

import { useState, useEffect } from 'react';
import { userSalaryApi, UserSalary } from '../../lib/api';

export default function AdminPage() {
  const [userSalaries, setUserSalaries] = useState<UserSalary[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<UserSalary>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchUserSalaries();
  }, []);

  const fetchUserSalaries = async () => {
    try {
      const response = await userSalaryApi.getAll();
      if (response.success) {
        setUserSalaries(response.data);
      }
    } catch (error) {
      console.error('Error fetching user salaries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (userSalary: UserSalary) => {
    setEditingId(userSalary.id!);
    setEditingData({
      name: userSalary.name,
      email: userSalary.email,
      salary_local: userSalary.salary_local,
      salary_euros: userSalary.salary_euros,
      commission: userSalary.commission,
    });
  };

  const handleSave = async (id: number) => {
    try {
      const response = await userSalaryApi.update(id, editingData);
      if (response.success) {
        setMessage({ type: 'success', text: 'Record updated successfully!' });
        setEditingId(null);
        setEditingData({});
        fetchUserSalaries(); // Refresh the list
      } else {
        setMessage({ type: 'error', text: response.message || 'Failed to update record' });
      }
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'An error occurred while updating' 
      });
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingData({});
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this record?')) return;

    try {
      const response = await userSalaryApi.delete(id);
      if (response.success) {
        setMessage({ type: 'success', text: 'Record deleted successfully!' });
        fetchUserSalaries(); // Refresh the list
      } else {
        setMessage({ type: 'error', text: response.message || 'Failed to delete record' });
      }
    } catch (error: any) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'An error occurred while deleting' 
      });
    }
  };

  const handleInputChange = (field: keyof UserSalary, value: string | number) => {
    setEditingData({
      ...editingData,
      [field]: value,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage salary records and view calculated salaries</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-md ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Salary (Local)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Salary (EUR)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Commission
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Displayed Salary
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {userSalaries.map((userSalary) => (
                  <tr key={userSalary.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === userSalary.id ? (
                        <input
                          type="text"
                          value={editingData.name || ''}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      ) : (
                        <div className="text-sm font-medium text-gray-900">{userSalary.name}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === userSalary.id ? (
                        <input
                          type="email"
                          value={editingData.email || ''}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{userSalary.email}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === userSalary.id ? (
                        <input
                          type="number"
                          step="0.01"
                          value={editingData.salary_local || ''}
                          onChange={(e) => handleInputChange('salary_local', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">€{userSalary.salary_local}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === userSalary.id ? (
                        <input
                          type="number"
                          step="0.01"
                          value={editingData.salary_euros || ''}
                          onChange={(e) => handleInputChange('salary_euros', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">
                          {userSalary.salary_euros ? `€${userSalary.salary_euros}` : '-'}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === userSalary.id ? (
                        <input
                          type="number"
                          step="0.01"
                          value={editingData.commission || ''}
                          onChange={(e) => handleInputChange('commission', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">€{userSalary.commission}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-green-600">
                        €{userSalary.displayed_salary || 0}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {editingId === userSalary.id ? (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleSave(userSalary.id!)}
                            className="text-green-600 hover:text-green-900"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancel}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(userSalary)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(userSalary.id!)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {userSalaries.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No salary records found.</p>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Back to Form
          </a>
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