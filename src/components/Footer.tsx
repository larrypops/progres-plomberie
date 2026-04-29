import Image from 'next/image';
import Link from 'next/link';
import { Phone, Clock, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="mb-6 flex items-center gap-3">
            <Image src="/logo.svg" alt="Logo Progrès Plomberie" width={48} height={48} className="h-12 w-12 rounded-xl" />
            <span className="text-2xl font-bold tracking-tight">Progrès <span className="text-blue-400">Plomberie</span></span>
          </Link>
          <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
            Votre expert plombier à Douala. Intervention rapide 24h/24 pour tous vos besoins en dépannage, installation et rénovation sanitaire. 
            Satisfaction garantie et prix transparents.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors"><Facebook className="w-5 h-5"/></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors"><Instagram className="w-5 h-5"/></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors"><Linkedin className="w-5 h-5"/></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Liens rapides</h4>
          <ul className="space-y-3 text-gray-400">
            <li><Link href="/" className="hover:text-blue-400">Accueil</Link></li>
            <li><Link href="/about" className="hover:text-blue-400">À propos</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-1" />
              <span>Douala, Cameroun<br/><span className="text-xs">(Bonamoussadi, Akwa, Deido, Logbessou)</span></span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="break-words">+237 6 97 29 00 30</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-400" />
              <span>Disponible 24h/24 & 7j/7</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="text-center pt-8 border-t border-gray-800 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Progrès Plomberie. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
