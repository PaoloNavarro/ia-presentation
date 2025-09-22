'use client';

import { motion } from 'framer-motion';
import { FiFilm, FiMusic, FiGlobe, FiMessageSquare, FiZap, FiCpu } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const examples = [
  { icon: FiFilm, text: "Netflix: recomienda series que te gustarán", color: "text-red-500", bg: "bg-red-500/20" },
  { icon: FiMusic, text: "Spotify: descubre nueva música perfecta para ti", color: "text-green-500", bg: "bg-green-500/20" },
  { icon: FiGlobe, text: "Google Translate: traduce 100+ idiomas al instante", color: "text-blue-500", bg: "bg-blue-500/20" },
  { icon: FiMessageSquare, text: "TikTok: te muestra videos que te encantarán", color: "text-pink-500", bg: "bg-pink-500/20" },
];

const Introduction = () => {
  const [currentExample, setCurrentExample] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentExample((prev) => (prev + 1) % examples.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleExampleClick = (index: number) => {
    setCurrentExample(index);
    const IconComponent = examples[index].icon;
    toast(`🎆 ¡Descubriste un ejemplo de IA!`, {
      icon: <IconComponent />,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="text-center max-w-5xl mx-auto"
    >
      <motion.h2 
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🧠 Introducción al Tema
      </motion.h2>
      
      <motion.div
        className="bg-gradient-to-r from-purple-800 to-blue-800 p-8 rounded-xl mb-8 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            🤖
          </motion.div>
          <FiZap color="#facc15" size={24} />
          <FiCpu color="#a78bfa" size={32} />
        </div>
        
        <p className="text-xl mb-4">La IA es como un <strong className="text-yellow-400">ayudante súper inteligente</strong> que aprende de datos.</p>
        <p className="text-lg text-zinc-300">Puede <span className="text-green-400">predecir</span>, <span className="text-blue-400">crear</span>, <span className="text-purple-400">conversar</span> y <span className="text-red-400">controlar cosas</span>.</p>
      </motion.div>

      <h3 className="text-2xl font-bold mb-6 text-purple-400">🎆 Ejemplos que ya conoces:</h3>
      
      {/* Ejemplo destacado que cambia automáticamente */}
      <motion.div
        className="mb-8 p-6 bg-zinc-800 rounded-xl shadow-2xl"
        animate={{ scale: isAnimating ? 0.95 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div 
          key={currentExample}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-center justify-center gap-6 p-6 rounded-lg ${examples[currentExample].bg}`}
        >
          {(() => {
            const IconComponent = examples[currentExample].icon;
            return (
              <div className={`text-6xl ${examples[currentExample].color}`}>
                <IconComponent size={64} color="currentColor" />
              </div>
            );
          })()}
          <div className="text-left">
            <p className="text-2xl font-bold">{examples[currentExample].text}</p>
            <motion.div 
              className="w-full h-1 bg-gray-600 rounded mt-3"
              initial={{ width: 0 }}
            >
              <motion.div 
                className={`h-full rounded ${examples[currentExample].color.replace('text-', 'bg-')}`}
                animate={{ width: '100%' }}
                transition={{ duration: 3, ease: "linear" }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Grid de todos los ejemplos clickeables */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {examples.map((example, index) => {
          const IconComponent = example.icon;
          return (
            <motion.button
              key={index}
              onClick={() => handleExampleClick(index)}
              className={`p-6 rounded-lg transition-all duration-300 ${
                index === currentExample 
                  ? `${example.bg} border-2 border-current ${example.color}` 
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400'
              }`}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                  fontSize: '2.25rem', // text-4xl
                }}
              >
                <IconComponent
                  size={36}
                  color={index === currentExample
                    ? example.color.replace('text-', '').replace('-500', '')
                    : '#a1a1aa' // zinc-400
                  }
                />
              </div>
              <p className="text-sm font-semibold">
                {example.text.split(':')[0]}
              </p>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        className="mt-8 p-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-yellow-400 font-semibold">
          💡 ¡La IA ya está en tu vida diaria sin que te des cuenta!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Introduction;

