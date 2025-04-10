'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

export default function InscriptionEvenement() {
  const params = useParams();
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    nombreParticipants: 1,
    commentaires: '',
  });

  const evenement = {
    id: params.id,
    title: "Événement",
    date: "2024-05-01",
    lieu: "Lieu de l'événement",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous pouvez ajouter la logique pour envoyer le formulaire
    console.log('Inscription soumise:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-8">Inscription à l'événement</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">{evenement.title}</h2>
          <p className="text-gray-600">
            <span className="font-medium">Date:</span> {new Date(evenement.date).toLocaleDateString()}
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Lieu:</span> {evenement.lieu}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-gray-700">
              Nom complet
            </label>
            <input
              type="text"
              name="nom"
              id="nom"
              required
              value={formData.nom}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="telephone" className="block text-sm font-medium text-gray-700">
              Téléphone
            </label>
            <input
              type="tel"
              name="telephone"
              id="telephone"
              required
              value={formData.telephone}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="nombreParticipants" className="block text-sm font-medium text-gray-700">
              Nombre de participants
            </label>
            <input
              type="number"
              name="nombreParticipants"
              id="nombreParticipants"
              min="1"
              required
              value={formData.nombreParticipants}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="commentaires" className="block text-sm font-medium text-gray-700">
              Commentaires ou questions
            </label>
            <textarea
              name="commentaires"
              id="commentaires"
              rows={4}
              value={formData.commentaires}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Confirmer l'inscription
            </button>
          </div>
        </form>
      </div>
    </main>
  );
} 