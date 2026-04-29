"use client";

import { motion } from 'motion/react';
import { Phone, MessageSquare, Clock, ShieldCheck, MapPin, CheckCircle2, Droplets } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-50 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-[calc(100vw-2rem)] max-w-xl lg:w-auto lg:max-w-none"
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full">
                ✓ Disponible 24h/24 à Douala
              </span>
              <h1 className="mb-6 max-w-full break-words text-3xl leading-[1.12] font-extrabold text-gray-900 sm:text-5xl lg:text-7xl">
                Plombier professionnel à Douala <span className="block text-blue-600">Intervention rapide</span>
              </h1>
              <p className="mb-8 max-w-xl break-words text-lg leading-relaxed text-gray-600 md:text-xl">
                Dépannage, installation et réparation de vos systèmes de plomberie avec efficacité et professionnalisme. Travail propre et garanti.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a 
                  href="tel:697290030" 
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-base font-bold text-white shadow-xl shadow-blue-200 transition-all hover:-translate-y-1 hover:bg-blue-700 active:scale-95 sm:w-auto sm:px-8 sm:text-lg"
                >
                  <Phone className="w-6 h-6" /> Appeler maintenant
                </a>
                <a 
                  href="https://wa.me/237697290030" 
                  className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-green-500 bg-white px-6 py-4 text-base font-bold text-green-600 shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50 active:scale-95 sm:w-auto sm:px-8 sm:text-lg"
                >
                  <MessageSquare className="w-6 h-6" /> WhatsApp
                </a>
              </div>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                  <CheckCircle2 className="text-green-500 w-5 h-5"/> Intervention Rapide
                </div>
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                  <CheckCircle2 className="text-green-500 w-5 h-5"/> Travail Garanti
                </div>
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                  <CheckCircle2 className="text-green-500 w-5 h-5"/> Devis Transparent
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl sm:rounded-3xl">
                <img 
                  src="/images/image-02.webp" 
                  alt="Plombier professionnel installant une tuyauterie à Douala" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/20 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:rounded-2xl sm:p-6">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex -space-x-2">
                      {["image-01.webp", "image-03.webp", "image-05.webp"].map((image, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 overflow-hidden">
                           <img src={`/images/${image}`} alt="Réalisation plomberie" className="h-full w-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-bold text-gray-900">+500 Clients Satisfaits</span>
                  </div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Service disponible à Douala 24/7</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white" id="services">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">Nos services de plomberie</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg italic">Expertise technique complète pour particuliers et professionnels.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { 
                title: "Dépannage urgent", 
                desc: "Réparation de fuites, débouchage canalisation, problèmes de pression.", 
                icon: <Clock className="w-8 h-8 text-blue-600" />,
                details: ["Fuites d'eau", "Canalisations", "Pression d'eau"]
              },
              { 
                title: "Installation sanitaire", 
                desc: "Pose de WC, douches, lavabos et rénovation de salles de bain.", 
                icon: <Droplets className="w-8 h-8 text-blue-600" />,
                details: ["WC & Douches", "Lavabos", "Rénovation"]
              },
              { 
                title: "Réseaux et tuyauterie", 
                desc: "Installation de nouveaux réseaux d'eau et mise aux normes.", 
                icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
                details: ["Réseau d'eau", "Tuyauterie", "Mise aux normes"]
              },
              { 
                title: "Travaux bâtiment", 
                desc: "Plomberie sur chantier et solutions durables pour bâtiments.", 
                icon: <MapPin className="w-8 h-8 text-blue-600" />,
                details: ["Chantiers", "Maintenance", "Gros œuvre"]
              },
            ].map((s, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -10 }}
                className="flex h-full flex-col rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all hover:border-blue-200 hover:shadow-xl sm:p-8"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm border border-gray-50">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.details.map((d, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" /> {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden text-white text-center">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Une urgence plomberie ?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Une fuite ou une canalisation bouchée peut causer de gros dégâts. 
            Notre équipe intervient rapidement partout à Douala.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href="tel:697290030" 
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 py-5 text-xl font-black text-blue-600 shadow-2xl transition-all hover:bg-gray-100 sm:w-auto sm:gap-4 sm:px-10 sm:text-2xl"
            >
              <Phone className="w-8 h-8" /> 6 97 29 00 30
            </a>
          </div>
        </div>
      </section>

      {/* Local SEO Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="overflow-hidden rounded-3xl bg-gray-900 text-white sm:rounded-[3rem]">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <img src="/images/image-05.webp" alt="Installation de chauffe-eau par Progrès Plomberie" className="h-72 w-full object-cover lg:h-full" />
              <div className="p-8 sm:p-12 md:p-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-center">Plombier à Douala</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed text-center">
              Nous intervenons dans tous les quartiers de Douala :
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Bonamoussadi", "Akwa", "Deido", "Logbessou", "Makepe", "Bepanda", "Kotto", "Bonapriso"].map((city, i) => (
                <span key={i} className="px-5 py-2.5 bg-gray-800 text-blue-400 rounded-full text-sm font-bold border border-gray-700">
                  {city}
                </span>
              ))}
            </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
