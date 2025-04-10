'use client';

import { useState, useEffect } from 'react';
import { FaPaperPlane, FaUser } from 'react-icons/fa';

interface Message {
  id: number;
  user: string;
  content: string;
  timestamp: string;
}

export default function Discussion() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      user: 'John Doe',
      content: 'Bonjour à tous !',
      timestamp: '2024-03-15T10:00:00',
    },
    {
      id: 2,
      user: 'Jane Smith',
      content: 'Salut ! Comment allez-vous ?',
      timestamp: '2024-03-15T10:05:00',
    },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: messages.length + 1,
      user: 'Utilisateur actuel', // À remplacer par le nom de l'utilisateur connecté
      content: newMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-8">Espace de Discussion</h1>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* En-tête */}
          <div className="bg-blue-600 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">Discussion générale</h2>
          </div>
          
          {/* Zone de messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <FaUser className="text-gray-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg px-4 py-2">
                    <p className="font-medium text-gray-900">{message.user}</p>
                    <p className="text-gray-700">{message.content}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(message.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Zone de saisie */}
          <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
            <div className="flex space-x-4">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Écrivez votre message..."
                className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <FaPaperPlane />
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
} 