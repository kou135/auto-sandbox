'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    username: 'standard_user',
    password: 'secret_sauce',
    firstName: '',
    lastName: '',
    postalCode: '',
    itemName: 'Sauce Labs Bike Light',
  });

  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('running');
    setMessage('Automation is running... Check the browser window.');

    try {
      const response = await fetch('/api/automate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message);
      } else {
        setStatus('error');
        setMessage(data.message || 'Automation failed.');
      }
    } catch (error) {
      console.error('Request failed:', error);
      setStatus('error');
      setMessage('Failed to connect to the server.');
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Sauce Demo Automation</h1>
      
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Account Info */}
          <div className="p-4 bg-blue-50 rounded border border-blue-100 mb-4">
            <h2 className="font-semibold text-blue-800 mb-2">Account Info</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                />
              </div>
            </div>
          </div>

          {/* Checkout Info */}
          <div className="p-4 bg-green-50 rounded border border-green-100 mb-4">
            <h2 className="font-semibold text-green-800 mb-2">Checkout Info</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border"
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Postal Code (Card ID)</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border"
                  placeholder="12345"
                />
              </div>
            </div>
          </div>

          {/* Item Selection */}
          <div className="p-4 bg-yellow-50 rounded border border-yellow-100 mb-4">
            <h2 className="font-semibold text-yellow-800 mb-2">Order Item</h2>
            <div>
                <label className="block text-sm font-medium text-gray-700">Item Name</label>
                <select
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-yellow-500 sm:text-sm p-2 border"
                >
                  <option value="Sauce Labs Backpack">Sauce Labs Backpack</option>
                  <option value="Sauce Labs Bike Light">Sauce Labs Bike Light</option>
                  <option value="Sauce Labs Bolt T-Shirt">Sauce Labs Bolt T-Shirt</option>
                  <option value="Sauce Labs Fleece Jacket">Sauce Labs Fleece Jacket</option>
                  <option value="Sauce Labs Onesie">Sauce Labs Onesie</option>
                  <option value="Test.allTheThings() T-Shirt (Red)">Test.allTheThings() T-Shirt (Red)</option>
                </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'running'}
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
              ${status === 'running' ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'}`}
          >
            {status === 'running' ? 'Running...' : 'Execute Automation'}
          </button>
        </form>

        {/* Status Message */}
        {message && (
          <div className={`mt-4 p-4 rounded-md ${
            status === 'success' ? 'bg-green-100 text-green-800' : 
            status === 'error' ? 'bg-red-100 text-red-800' : 
            'bg-blue-100 text-blue-800'
          }`}>
            <p className="font-medium">{status === 'running' ? 'Status: Running' : status === 'success' ? 'Status: Success' : 'Status: Error'}</p>
            <p className="text-sm">{message}</p>
          </div>
        )}
      </div>
    </main>
  );
}
