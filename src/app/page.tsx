import Link from 'next/link';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link href="/" className="flex items-center">
                <span className="text-xl font-bold">Expérience Tech</span>
              </Link>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link href="/prestations" className="inline-flex items-center px-1 pt-1 text-sm font-medium">
                  Prestations
                </Link>
                <Link href="/formations" className="inline-flex items-center px-1 pt-1 text-sm font-medium">
                  Formations
                </Link>
                <Link href="/evenements" className="inline-flex items-center px-1 pt-1 text-sm font-medium">
                  Événements
                </Link>
                <Link href="/a-propos" className="inline-flex items-center px-1 pt-1 text-sm font-medium">
                  À propos
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <Link href="/connexion" className="text-sm font-medium">
                Connexion
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Bienvenue chez Expérience Tech
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base sm:text-lg md:mt-5 md:text-xl">
              Votre partenaire pour l'excellence technologique
            </p>
          </div>
        </div>
      </section>

      {/* Social Media Links */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
              <FaFacebook className="h-6 w-6" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
              <FaTwitter className="h-6 w-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
              <FaLinkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
