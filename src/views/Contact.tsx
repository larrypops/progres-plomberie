"use client";

import { motion } from 'motion/react';
import { Phone, MessageSquare, MapPin, Droplets } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-gray-900 pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl">
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">Contactez <span className="text-blue-400">Progrès Plomberie</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Besoin d'un dépannage immédiat ou d'un devis gratuit ? Remplissez le formulaire ou contactez-nous directement par téléphone.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Contact Info */}
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2 }
                }
              }}
              className="space-y-12"
            >
              <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase tracking-widest flex items-center gap-4">
                   <div className="w-12 h-1 bg-blue-600"></div> Coordonnées
                </h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-blue-50 rounded-2xl shrink-0">
                      <Phone className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Téléphone</h4>
                      <p className="break-words text-2xl font-black text-gray-900">+237 6 97 29 00 30</p>
                      <p className="text-gray-500 font-medium">Disponible pour appels 24/7</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-green-50 rounded-2xl shrink-0">
                      <MessageSquare className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">WhatsApp</h4>
                      <a href="https://wa.me/237697290030" className="text-2xl font-black text-green-600 hover:underline">Chat direct</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="p-4 bg-gray-50 rounded-2xl shrink-0 border border-gray-100">
                      <MapPin className="w-8 h-8 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Localisation</h4>
                      <p className="text-2xl font-black text-gray-900">Douala, Cameroun</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}
                className="rounded-3xl border border-gray-100 bg-gray-50 p-6 sm:rounded-[3rem] sm:p-10"
              >
                <img src="/images/image-01.webp" alt="Équipements sanitaires proposés par Progrès Plomberie" className="mb-8 h-64 w-full rounded-2xl object-cover" />
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                   <h3 className="text-xl font-bold text-gray-900">Horaires de service</h3>
                   <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold animate-pulse">OUVERT 24h/24</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-3xl border border-gray-100 bg-white p-6 pt-16 shadow-2xl shadow-blue-100 sm:rounded-[3.5rem] sm:p-10 sm:pt-16"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white p-5 rounded-3xl shadow-xl">
                 <Droplets className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-8 text-center tracking-tighter">Envoyez une demande</h3>
              <form className="space-y-6" onSubmit={(e) => {
                 e.preventDefault();
                 alert('Merci ! Votre demande a été envoyée.');
              }}>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 px-2">Nom complet</label>
                  <input 
                    type="text" 
                    className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-lg"
                    required
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 px-2">Téléphone</label>
                  <input 
                    type="tel" 
                    className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none font-medium text-lg"
                    required
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 shadow-xl transition-all active:scale-95"
                >
                  Envoyer
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
