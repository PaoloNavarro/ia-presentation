'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface PresentationProps {
  onNext?: () => void;
}

export default function Presentation({ onNext }: PresentationProps) {
  const [showFireworks, setShowFireworks] = useState(false);

  const handleStart = () => {
    setShowFireworks(true);

    // Ocultar fuegos artificiales después de 2 segundos
    setTimeout(() => setShowFireworks(false), 2000);

    // Llamar a onNext si existe
    if (onNext) onNext();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative">
      <div className="w-full max-w-4xl bg-gradient-to-b from-indigo-900 via-purple-800 to-pink-700 rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
        
        {/* Icono animado arriba */}
        <motion.div
          className="mb-6 text-yellow-300 text-7xl drop-shadow-lg"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120 }}
        >
          🧠
        </motion.div>

        {/* Nombre del taller */}
        <motion.h1
          className="text-4xl sm:text-6xl font-extrabold text-white drop-shadow-xl"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          🚀 CREA · PIENSA · JUEGA INTELIGENTE 🎮
        </motion.h1>

        {/* Subtítulo */}
        <motion.h2
          className="mt-4 text-lg sm:text-2xl text-pink-200 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Un taller interactivo para descubrir la <span className="text-yellow-300 font-bold">Inteligencia Artificial</span> jugando 🤖✨
        </motion.h2>

        {/* Descripción */}
        <motion.p
          className="mt-6 text-base sm:text-lg max-w-2xl text-indigo-100 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Tendrás dinámicas, retos y juegos
          que te harán experimentar cómo la IA ya está cambiando el mundo 🌍.  
          <span className="font-semibold text-pink-300">¡Aprenderemos creando!</span>
        </motion.p>

        {/* Botón */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <button
            onClick={handleStart}
            className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-bold px-8 py-4 rounded-full shadow-xl text-lg transition-transform duration-200 hover:scale-105"
          >
            🌟 Empezar la Aventura
          </button>
        </motion.div>

        {/* Fuegos artificiales con emojis */}
        {showFireworks && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="text-3xl"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                animate={{
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 400,
                  opacity: 0,
                  scale: 1.5,
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 1 }}
              >
                🎆
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
