'use client';

import { useState } from 'react';
import Link from 'next/link';

const formations = [
  {
    id: 1,
    title: "Formation 1",
    description: "Description de la formation 1",
    price: "100€",
    duration: "2 heures",
  },
  {
    id: 2,
    title: "Formation 2",
    description: "Description de la formation 2",
    price: "150€",
    duration: "3 heures",
  },
  // Ajoutez d'autres formations selon vos besoins
];

export default function Formations() {
  const [selectedFormation, setSelectedFormation] = useState<number | null>(null);

  const handlePayment = async (formationId: number) => {
    // Ici, vous pouvez intégrer votre système de paiement (Stripe, PayPal, etc.)
    console.log('Paiement pour la formation:', formationId);
  };

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-12">Formations en Ligne</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {formations.map((formation) => (
            <div key={formation.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">{formation.title}</h2>
              <p className="text-gray-600 mb-4">{formation.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">{formation.price}</span>
                <span className="text-sm text-gray-500">{formation.duration}</span>
              </div>
              
              <div className="space-y-4">
                <Link
                  href={`/formations/${formation.id}`}
                  className="block w-full text-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  Voir le détail
                </Link>
                
                <button
                  onClick={() => handlePayment(formation.id)}
                  className="block w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                >
                  Commencer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 