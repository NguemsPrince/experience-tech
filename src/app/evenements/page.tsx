'use client';

import { useState } from 'react';
import Link from 'next/link';

const evenements = [
  {
    id: 1,
    title: "Événement 1",
    date: "2024-05-01",
    lieu: "Lieu 1",
    description: "Description de l'événement 1",
    places: 50,
  },
  {
    id: 2,
    title: "Événement 2",
    date: "2024-06-15",
    lieu: "Lieu 2",
    description: "Description de l'événement 2",
    places: 30,
  },
  // Ajoutez d'autres événements selon vos besoins
];

export default function Evenements() {
  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-12">Nos Événements</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {evenements.map((evenement) => (
            <div key={evenement.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">{evenement.title}</h2>
              <div className="mb-4">
                <p className="text-gray-600">
                  <span className="font-medium">Date:</span> {new Date(evenement.date).toLocaleDateString()}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Lieu:</span> {evenement.lieu}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Places disponibles:</span> {evenement.places}
                </p>
              </div>
              <p className="text-gray-600 mb-6">{evenement.description}</p>
              
              <Link
                href={`/evenements/${evenement.id}/inscription`}
                className="block w-full text-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                S'inscrire
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 