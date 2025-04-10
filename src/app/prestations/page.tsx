import Link from 'next/link';
import { FaFacebook, FaWhatsapp } from 'react-icons/fa';

const services = [
  {
    title: "Service 1",
    description: "Description du service 1",
    facebookLink: "https://facebook.com/votre-page",
    whatsappLink: "https://wa.me/votre-numero",
  },
  {
    title: "Service 2",
    description: "Description du service 2",
    facebookLink: "https://facebook.com/votre-page",
    whatsappLink: "https://wa.me/votre-numero",
  },
  // Ajoutez d'autres services selon vos besoins
];

export default function Prestations() {
  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-12">Nos Prestations et Services</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">{service.title}</h2>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="flex flex-col space-y-4">
                <div className="flex space-x-4">
                  <a
                    href={service.facebookLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    <FaFacebook className="mr-2" />
                    En savoir plus
                  </a>
                  <a
                    href={service.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    <FaWhatsapp className="mr-2" />
                    En savoir plus
                  </a>
                </div>
                
                <Link
                  href="/devis"
                  className="flex items-center justify-center px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900"
                >
                  Sur devis
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
} 