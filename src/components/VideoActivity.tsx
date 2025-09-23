'use client';

import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';

const VideoActivity = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="text-center max-w-4xl mx-auto"
    >
      <motion.h2
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🎥 Actividad Positiva
      </motion.h2>

      <p className="text-xl text-zinc-300 mb-8">Comenzamos con un video motivador sobre IA</p>

      <div className="bg-gradient-to-r from-green-900 to-blue-900 p-8 rounded-xl shadow-2xl">
        <h3 className="text-3xl font-bold mb-4">Video Introductorio</h3>
        <p className="text-lg text-zinc-300 mb-6">
          Mira este video motivador sobre la Inteligencia Artificial antes de continuar con el taller.
        </p>
        <div className="flex justify-center">
          <iframe
            src="https://drive.google.com/file/d/1h8AFtSxXv59ZGStYxWrWC_wy7J4cWv3f/preview"
            width="640"
            height="480"
            allow="autoplay"
            className="rounded-lg shadow-lg"
          ></iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoActivity;