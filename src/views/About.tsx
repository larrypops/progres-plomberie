"use client";

import { motion } from 'motion/react';
import { ShieldCheck, Clock, Droplets, CheckCircle2 } from 'lucide-react';

const About = () => (
  <div className="bg-white min-h-screen">
    {/* Page Header */}
    <section className="border-b border-gray-100 bg-gray-50 pt-28 pb-14 sm:pt-32 sm:pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">À propos de Progrès Plomberie</h1>
          <p className="text-xl text-gray-600 mb-4 leading-relaxed">
            Votre partenaire de confiance pour tous vos besoins en hydraulique et assainissement au cœur de Douala.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Intro */}
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 border-l-4 border-blue-600 pl-6 uppercase tracking-wider">Notre Histoire & Mission</h2>
             <div className="space-y-6 text-gray-600">
                <p>
                  Progrès Plomberie est une entreprise spécialisée dans les services de plomberie à Douala. Nous accompagnons particuliers et entreprises dans leurs besoins en installation, dépannage et maintenance.
                </p>
                <img src="/images/image-04.webp" alt="Réseau de tuyauterie installé par Progrès Plomberie" className="max-h-[480px] w-full rounded-2xl object-cover shadow-xl" />
                <div className="grid sm:grid-cols-3 gap-6 pt-8">
                   {[
                     { label: "Mission", title: "Fournir un service rapide et fiable", icon: <ShieldCheck className="w-8 h-8 text-blue-600"/> },
                     { label: "Engagement", title: "Résoudre les urgences efficacement", icon: <Clock className="w-8 h-8 text-blue-600"/> },
                     { label: "Vision", title: "Garantir 100% de satisfaction client", icon: <Droplets className="w-8 h-8 text-blue-600"/> }
                   ].map((item, i) => (
                     <motion.div 
                        key={i} 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 bg-gray-50 rounded-2xl text-center"
                      >
                        <div className="mb-4 flex justify-center">{item.icon}</div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{item.label}</span>
                        <h4 className="text-sm font-bold text-gray-900 mt-2">{item.title}</h4>
                     </motion.div>
                   ))}
                </div>
             </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
             <div className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white shadow-2xl sm:rounded-[2.5rem]">
                <img src="/images/image-03.webp" alt="Matériel sanitaire et robinetterie disponible à Douala" className="mb-8 h-56 w-full rounded-2xl object-cover" />
                <div className="relative z-10">
                   <h3 className="text-2xl font-bold mb-4">Notre Expertise</h3>
                   <ul className="space-y-4">
                     {["Dépannage rapide", "Installation sanitaire", "Réseaux hydrauliques", "Travaux bâtiment"].map((exp, i) => (
                       <li key={i} className="flex gap-3 items-center">
                          <CheckCircle2 className="w-5 h-5 text-blue-200" /> 
                          <span className="font-semibold text-lg">{exp}</span>
                       </li>
                     ))}
                   </ul>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
