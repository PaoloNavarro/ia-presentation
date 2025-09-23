'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icebreaker from '@/components/Icebreaker';
import Introduction from '@/components/Introduction';
import Reflection from '@/components/Reflection';
import SongActivity from '@/components/SongActivity';
import VideoActivity from '@/components/VideoActivity';
import Workshop from '@/components/Workshop';
import Presentation from '@/components/presentation';
import Navigation from '@/components/Navigation';
import SoundEffects, { useSoundEffects } from '@/components/SoundEffects';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';

const sections = [
  { component: Presentation, title: 'Inicio', duration: '10 min' },
  { component: VideoActivity, title: 'Actividad Positiva', duration: '5 min' },
  { component: Icebreaker, title: 'Rompehielos', duration: '5-10 min' },
  { component: Introduction, title: 'Introducción', duration: '10 min' },
  { component: Workshop, title: 'Desarrollo del Taller', duration: '30-45 min' },
  { component: Reflection, title: 'Reflexión y Cierre', duration: '10 min' },
  { component: SongActivity, title: 'Ejercicio Final', duration: '10 min' },

];

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { isEnabled: soundEnabled, setIsEnabled: setSoundEnabled } = useSoundEffects();

  useEffect(() => {
    // Simulamos una carga inicial
    const timer = setTimeout(() => {
      setIsLoading(false);
      toast.success('¡Bienvenidos al taller de IA! 🚀');
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (section: number) => {
    if (section >= 0 && section < sections.length) {
      setCurrentSection(section);
      toast(`Sección: ${sections[section].title}`, {
        icon: '📍',
        duration: 2000,
      });
    }
  };

  // Habilitar navegación por teclado
  useKeyboardNavigation({
    currentSection,
    totalSections: sections.length,
    onNavigate: handleNavigate,
    isEnabled: !isLoading
  });

  const CurrentComponent = sections[currentSection].component;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            className="w-20 h-20 border-4 border-purple-400 border-t-transparent rounded-full mx-auto mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.h1 
            className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            🤖 IA en Acción
          </motion.h1>
          <motion.p 
            className="text-xl text-zinc-300"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Crea, Juega y Piensa Inteligente
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1f2937',
            color: '#f3f4f6',
            border: '1px solid #374151',
          },
        }}
      />
      
      {/* Header con información de la sección */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-gray-700"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">IA en Acción</h1>
            {/* <p className="text-sm text-zinc-400">Taller para adolescentes (12-18 años)</p> */}
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-white">{sections[currentSection].title}</p>
            <p className="text-sm text-zinc-400">Duración: {sections[currentSection].duration}</p>
          </div>
        </div>
      </motion.header>

      {/* Contenido principal */}
      <main className="pt-24 pb-32 min-h-screen flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full max-w-6xl"
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navegación */}
      <Navigation 
        currentSection={currentSection}
        totalSections={sections.length}
        onNavigate={handleNavigate}
      />

      {/* Efectos de sonido */}
      <SoundEffects 
        isEnabled={soundEnabled}
        onToggle={() => setSoundEnabled(!soundEnabled)}
      />

      {/* Ayuda de atajos de teclado */}
      {/* <motion.div
        className="fixed bottom-4 right-4 bg-black/70 backdrop-blur-md p-3 rounded-lg text-xs text-zinc-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        <p><kbd className="bg-zinc-700 px-1 rounded">←→</kbd> Navegar</p>
        <p><kbd className="bg-zinc-700 px-1 rounded">1-4</kbd> Ir a sección</p>
        <p><kbd className="bg-zinc-700 px-1 rounded">Space</kbd> Siguiente</p>
      </motion.div> */}

      {/* Indicadores de progreso lateral */}
      <div className="fixed left-8 top-1/2 transform -translate-y-1/2 space-y-4">
        {sections.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => handleNavigate(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              index === currentSection 
                ? 'bg-purple-500 scale-125' 
                : index < currentSection 
                  ? 'bg-green-500' 
                  : 'bg-gray-600'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            title={sections[index].title}
          />
        ))}
      </div>
    </div>
  );
}
