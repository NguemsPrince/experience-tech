'use client';

import { useState } from 'react';
import { FaUsers, FaCalendarAlt, FaGraduationCap, FaEnvelope, FaChartLine } from 'react-icons/fa';

const stats = [
  { name: 'Utilisateurs', value: '1,234', icon: FaUsers },
  { name: 'Événements', value: '12', icon: FaCalendarAlt },
  { name: 'Formations', value: '8', icon: FaGraduationCap },
  { name: 'Messages', value: '45', icon: FaEnvelope },
];

const recentActivities = [
  { id: 1, type: 'inscription', user: 'John Doe', date: '2024-03-15', details: 'Inscription à la formation React' },
  { id: 2, type: 'evenement', user: 'Jane Smith', date: '2024-03-14', details: 'Inscription à l\'événement Tech Day' },
  { id: 3, type: 'message', user: 'Mike Johnson', date: '2024-03-13', details: 'Nouveau message de contact' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Tableau de Bord Administrateur</h1>
          <div className="flex space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Paramètres
            </button>
            <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
              Déconnexion
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white shadow rounded-lg mb-8">
          <nav className="flex space-x-8 p-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-2 rounded-md ${
                activeTab === 'overview'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-3 py-2 rounded-md ${
                activeTab === 'users'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Utilisateurs
            </button>
            <button
              onClick={() => setActiveTab('formations')}
              className={`px-3 py-2 rounded-md ${
                activeTab === 'formations'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Formations
            </button>
            <button
              onClick={() => setActiveTab('evenements')}
              className={`px-3 py-2 rounded-md ${
                activeTab === 'evenements'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Événements
            </button>
          </nav>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Activités récentes */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Activités récentes</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(activity.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
} 