'use client';

import { motion } from 'framer-motion';
import { FiPlay, FiCheckCircle, FiXCircle, FiRefreshCw } from 'react-icons/fi';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSoundEffects } from '@/components/SoundEffects';

// Conjunto ampliado a 10 imágenes (puedes cambiarlas por las tuyas)
const images = [
  { src: '/images/image1.png', isAI: true, description: 'Gato con alas de mariposa' },
  { src: '/images/imagen2.jpg', isAI: false, description: 'Paisaje de montaña' },
  { src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9', isAI: false, description: 'Persona con características imposibles' },
  { src: '/images/imagen3.jpg', isAI: false, description: 'Foto de familia normal' },
  { src: '/images/imagen4.png', isAI: true, description: 'Un paisaje surrealista flotando en el espacio' },
  { src: '/images/imagen5.png', isAI: true, description: 'Un auto volador futurista' },
  { src: '/images/imagen6.jpg', isAI: false, description: 'Gente en una calle concurrida' },
  { src: '/images/imagen9.png', isAI: true, description: 'Un perro con una corona de flores y alas de colibrí' },
  { src: '/images/imagen10.jpg', isAI: false, description: 'Retrato de una persona mayor' },
  { src: '/images/final.jpeg', isAI: false, description: 'Un castillo hecho de dulces flotando en el cielo' },
];

const Icebreaker = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
  const { playSound } = useSoundEffects();

  const currentImage = images[currentImageIndex];

  const handleGuess = (isAI: boolean) => {
    const correct = isAI === currentImage.isAI;

    if (correct) {
      setScore(score + 1);
      playSound('success');
      toast.success('¡Correcto! 🎉');
    } else {
      playSound('error');
      toast.error('¡Incorrecto! 😅');
    }

    setShowResult(true);
    
    setTimeout(() => {
      setShowResult(false);
      if (currentImageIndex < images.length - 1) {
        setCurrentImageIndex(currentImageIndex + 1);
      } else {
        setGameState('end');
      }
    }, 2000);
  };

  const startGame = () => {
    setGameState('playing');
    resetGame();
  };

  const resetGame = () => {
    setCurrentImageIndex(0);
    setScore(0);
    setShowResult(false);
    setGameState('playing'); // O 'start' si quieres que vuelva a la pantalla de inicio.
  };

  const renderContent = () => {
    if (gameState === 'start') {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-800 p-8 rounded-xl shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">Adivina: ¿Real o IA?</h3>
          <p className="text-lg text-zinc-300 mb-6">
            Pondremos a prueba tus habilidades para diferenciar entre fotos reales y las generadas por inteligencia artificial.
          </p>
          <motion.button
            onClick={startGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-10 rounded-full flex items-center gap-2 mx-auto shadow-lg"
          >
            <FiPlay />
            Empezar a Jugar
          </motion.button>
        </motion.div>
      );
    }
    
    if (gameState === 'playing') {
      return (
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-zinc-800 p-8 rounded-xl shadow-2xl"
        >
     <div className="w-full h-64 bg-zinc-700 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
  <motion.img
    key={currentImage.src}
    src={currentImage.src}
    alt={currentImage.description}
    className="w-full h-full object-contain transition-opacity duration-500" // Cambio de object-cover a object-contain
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  />
</div>
          {!showResult ? (
            <motion.div 
              className="flex justify-center gap-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.button 
                onClick={() => handleGuess(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full flex items-center gap-2 shadow-lg"
              >
                <FiCheckCircle />
                📸 Real
              </motion.button>
              <motion.button 
                onClick={() => handleGuess(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-full flex items-center gap-2 shadow-lg"
              >
                <FiXCircle />
                🤖 IA
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold"
            >
              {currentImage.isAI ? '🤖 Hecho con IA' : '📸 Imagen Real'}
            </motion.div>
          )}
        </motion.div>
      );
    }
    
    if (gameState === 'end') {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 rounded-xl text-white"
        >
          <h3 className="text-3xl font-bold mb-4">¡Juego Completado! 🎉</h3>
          <p className="text-xl mb-4">Tu puntuación final: {score}/{images.length}</p>
          <motion.button
            onClick={resetGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 font-bold py-3 px-6 rounded-full flex items-center gap-2 mx-auto"
          >
            <FiRefreshCw />
            Jugar de nuevo
          </motion.button>
        </motion.div>
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-4xl mx-auto"
    >
      <motion.h2 
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🎮 Juguemos
      </motion.h2>
      
      <motion.p 
        className="text-xl mb-8 text-zinc-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        ¿Quién ha usado filtros en TikTok o Instagram? ¿Creen que eso es IA?
      </motion.p>
      
      {gameState === 'playing' && (
        <div className="mb-6">
          <p className="text-lg font-semibold mb-2">Puntuación: {score}/{images.length}</p>
          <div className="w-full bg-zinc-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentImageIndex / images.length) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {renderContent()}

    </motion.div>
  );
};

export default Icebreaker;