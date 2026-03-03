"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, GraduationCap, Video } from "lucide-react";
import Scene from "@/components/3d/Scene";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Scene />
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">educ<span className="text-blue-500">+</span></span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex gap-8"
          >
            <a href="#plateforme" className="text-sm text-gray-300 hover:text-white transition-colors">La Plateforme</a>
            <a href="#acteurs" className="text-sm text-gray-300 hover:text-white transition-colors">Pour Qui ?</a>
            <a href="#vision" className="text-sm text-gray-300 hover:text-white transition-colors">Notre Vision</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <a href="/login" className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-medium text-sm backdrop-blur-md">
              Connexion
            </a>
          </motion.div>
        </div>
      </nav>

      <section className="relative z-10 pt-40 pb-32 px-6 flex flex-col items-center justify-center min-h-screen text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            La révolution éducative en Afrique francophone commence ici.
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Connectez. Apprenez. <br />
            <span className="text-gradient">Excelez Ensemble.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            educ+ est l'écosystème numérique ultime reliant parents, écoles et professeurs d'élite, 
            garantissant une scolarité d'excellence et un accompagnement sans faille.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/register" className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all flex items-center gap-2 shadow-[0_0_30px_-5px_rgba(59,130,246,0.5)]">
              Rejoindre l'Écosystème <ArrowRight className="w-5 h-5" />
            </a>
            <a href="/dashboard" className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium transition-all">
              Découvrir la plateforme
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-6xl mx-auto w-full">
          {[
            { icon: <Users />, title: "Réseau Qualifié", desc: "Professeurs certifiés et évaluations transparentes." },
            { icon: <Video />, title: "Classes Virtuelles", desc: "Visioconférence HD intégrée pour le suivi à distance." },
            { icon: <BookOpen />, title: "Ressources Premium", desc: "Bibliothèque numérique et documents pédagogiques." }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (idx * 0.2), duration: 0.8 }}
              className="glass p-8 rounded-2xl flex flex-col items-start hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
