'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

const paymentMethods = [
  {
    id: 'card',
    name: 'Carte bancaire',
    icon: '💳',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: '📱',
  },
  {
    id: 'bank',
    name: 'Virement bancaire',
    icon: '🏦',
  },
];

export default function FormationDetail() {
  const params = useParams();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');

  const formation = {
    id: params.id,
    title: "Formation détaillée",
    description: "Description détaillée de la formation",
    price: "100€",
    duration: "2 heures",
    objectives: [
      "Objectif 1",
      "Objectif 2",
      "Objectif 3",
    ],
    programme: [
      "Module 1",
      "Module 2",
      "Module 3",
    ],
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      alert('Veuillez sélectionner un mode de paiement');
      return;
    }
    // Ici, vous pouvez intégrer votre système de paiement
    console.log('Paiement avec:', selectedPaymentMethod);
  };

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">{formation.title}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <p className="text-gray-600 mb-6">{formation.description}</p>
              
              <h2 className="text-xl font-semibold mb-4">Objectifs</h2>
              <ul className="list-disc list-inside mb-6">
                {formation.objectives.map((objective, index) => (
                  <li key={index} className="text-gray-600">{objective}</li>
                ))}
              </ul>
              
              <h2 className="text-xl font-semibold mb-4">Programme</h2>
              <ul className="list-disc list-inside">
                {formation.programme.map((module, index) => (
                  <li key={index} className="text-gray-600">{module}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Paiement</h2>
              <div className="mb-6">
                <p className="text-2xl font-bold">{formation.price}</p>
                <p className="text-sm text-gray-500">{formation.duration}</p>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-medium">Choisissez votre mode de paiement</h3>
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center space-x-3 p-3 border rounded-md cursor-pointer hover:bg-gray-50"
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPaymentMethod === method.id}
                      onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                      className="h-4 w-4 text-blue-600"
                    />
                    <span className="text-xl">{method.icon}</span>
                    <span>{method.name}</span>
                  </label>
                ))}
                
                <button
                  onClick={handlePayment}
                  className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  Payer maintenant
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 