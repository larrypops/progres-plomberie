"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'À Propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16 sm:h-20 flex items-center shadow-sm">
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="group flex min-w-0 items-center gap-2">
          <Image src="/logo.svg" alt="Logo Progrès Plomberie" width={44} height={44} priority className="h-10 w-10 rounded-lg sm:h-11 sm:w-11" />
          <span className="truncate text-lg font-bold tracking-tight text-gray-900 sm:text-2xl">Progrès <span className="text-blue-600">Plomberie</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                pathname === link.path ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:697290030"
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Appeler
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 sm:top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl md:hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
          <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium p-2 rounded-lg ${
                    pathname === link.path ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-2 border-t border-gray-50">
                <a href="tel:697290030" className="flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded-lg font-bold">
                  <Phone className="w-5 h-5" /> Appeler maintenant
                </a>
                <a href="https://wa.me/237697290030" className="flex items-center justify-center gap-2 bg-green-500 text-white p-3 rounded-lg font-bold">
                  <MessageSquare className="w-5 h-5" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
