'use client';

import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiHome } from 'react-icons/fi';

interface NavigationProps {
  currentSection: number;
  totalSections: number;
  onNavigate: (section: number) => void;
}

const Navigation = ({ currentSection, totalSections, onNavigate }: NavigationProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4 bg-zinc-900 p-4 rounded-full shadow-lg"
    >
      <button
        onClick={() => onNavigate(currentSection - 1)}
        disabled={currentSection === 0}
        className="p-3 bg-blue-500 hover:bg-blue-600 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white rounded-full transition-colors"
      >
        <FiArrowLeft />
      </button>
      
      <button
        onClick={() => onNavigate(0)}
        className="p-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors"
      >
        <FiHome />
      </button>
      
      <div className="flex items-center gap-2 px-4">
        <span className="text-white font-bold">{currentSection + 1}</span>
        <span className="text-zinc-400">/</span>
        <span className="text-zinc-400">{totalSections}</span>
      </div>
      
      <button
        onClick={() => onNavigate(currentSection + 1)}
        disabled={currentSection === totalSections - 1}
        className="p-3 bg-blue-500 hover:bg-blue-600 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white rounded-full transition-colors"
      >
        <FiArrowRight />
      </button>
    </motion.div>
  );
};

export default Navigation;
