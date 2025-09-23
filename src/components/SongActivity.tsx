'use client';

import { motion } from 'framer-motion';
import { FiMusic } from 'react-icons/fi';

const SongActivity = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="text-center max-w-4xl mx-auto"
    >
      <motion.h2
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🎵 Ejercicio Final
      </motion.h2>

      <p className="text-xl text-zinc-300 mb-8">Despidámonos con una canción</p>

      <div className="bg-gradient-to-r from-pink-900 to-purple-900 p-8 rounded-xl shadow-2xl">
        <h3 className="text-3xl font-bold mb-4">Crea tu propia canción con IA</h3>
        <p className="text-lg text-zinc-300 mb-6">
          Como ejercicio final, vamos a Suno AI para crear una canción original. ¡Deja volar tu creatividad!
        </p>
        <motion.button
          onClick={() => window.open('https://suno.ai/', '_blank')}
          className="bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-full font-bold text-xl flex items-center gap-3 mx-auto"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiMusic className="text-2xl" /> Ir a Suno AI
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SongActivity;