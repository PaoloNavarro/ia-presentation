'use client';

import { motion } from 'framer-motion';
import { FiVolume2, FiVolumeX, FiMusic } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';

interface SoundEffectsProps {
  isEnabled: boolean;
  onToggle: () => void;
}

const SoundEffects = ({ isEnabled, onToggle }: SoundEffectsProps) => {
  const [soundWave, setSoundWave] = useState(false);
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);

  // Simular onda de sonido
  useEffect(() => {
    if (isEnabled) {
      const interval = setInterval(() => {
        setSoundWave(prev => !prev);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isEnabled]);

  // Música de fondo
  useEffect(() => {
    if (isEnabled) {
      if (!backgroundMusicRef.current) {
        backgroundMusicRef.current = new Audio('/sounds/music.wav');
        backgroundMusicRef.current.loop = true;
        backgroundMusicRef.current.volume = 0.1;
      }
      backgroundMusicRef.current.play().catch(() => {});
    } else {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.pause();
        backgroundMusicRef.current.currentTime = 0;
      }
    }
  }, [isEnabled]);

  return (
    <div className="fixed top-4 right-4 z-50">
      <motion.button
        onClick={onToggle}
        className={`p-3 rounded-full transition-all ${
          isEnabled 
            ? 'bg-green-500 hover:bg-green-600 text-white' 
            : 'bg-gray-600 hover:bg-gray-500 text-gray-300'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={isEnabled && soundWave ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        {isEnabled ? <FiVolume2 /> : <FiVolumeX />}
      </motion.button>
      
      {isEnabled && (
        <motion.div
          className="absolute -bottom-2 -right-2"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ 
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FiMusic color="#facc15" size={16} />
        </motion.div>
      )}
    </div>
  );
};

// Hook personalizado para usar efectos de sonido
export const useSoundEffects = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  const playSound = (type: 'success' | 'error' | 'info' | 'music') => {
    if (!isEnabled) return;

    // Extensiones de archivos
    const extensions = {
      success: 'wav',
      error: 'wav',
      info: 'mp3',
      music: 'wav'
    };

    // Reproducir sonido
    const audio = new Audio(`/sounds/${type}.${extensions[type]}`);
    audio.play().catch(() => {});

    const soundEmojis = {
      success: '🔔',
      error: '❌',
      info: '💭',
      music: '🎵'
    };

    const soundMessages = {
      success: '¡Ding! Respuesta correcta',
      error: '¡Buzz! Incorrecto',
      info: '¡Pop! Nueva información',
      music: '♪ Sonido musical ♪'
    };

    toast(soundMessages[type], {
      icon: soundEmojis[type],
      duration: 1500,
      style: {
        background: '#000',
        color: '#fff',
        fontSize: '14px',
      }
    });

    // Simular vibración
    if (navigator.vibrate) {
      navigator.vibrate(type === 'success' ? 200 : type === 'error' ? [100, 50, 100] : 100);
    }
  };

  return {
    isEnabled,
    setIsEnabled,
    playSound
  };
};

export default SoundEffects;
