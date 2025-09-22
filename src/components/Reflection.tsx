'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FiHelpCircle, FiAlertTriangle, FiGift, FiCheck, FiX, FiStar, FiHeart } from 'react-icons/fi';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSoundEffects } from '@/components/SoundEffects';

const quizQuestions = [
  {
    question: "¿Qué aprendiste hoy sobre la IA?",
    icon: FiHelpCircle,
    color: "text-blue-500",
    options: [
      "Que es magia y no la entiendo",
      "Que aprende de datos y puede ayudarme",
      "Que va a reemplazar a todos los humanos",
      "Que solo sirve para hacer trampa"
    ],
    correct: 1,
    explanation: "¡Exacto! La IA aprende de datos y puede ser una herramienta útil para potenciar nuestras habilidades."
  },
  {
    question: "¿Qué riesgos ves si usas IA para todo?",
    icon: FiAlertTriangle,
    color: "text-orange-500",
    options: [
      "Ningún riesgo, la IA es perfecta",
      "Podría volverme dependiente y no aprender",
      "Solo que sea muy lenta",
      "Que cueste mucho dinero"
    ],
    correct: 1,
    explanation: "¡Correcto! La dependencia excesiva puede impedir que desarrolles tus propias habilidades."
  },
  {
    question: "¿Cómo usar IA para potenciar tu creatividad?",
    icon: FiGift,
    color: "text-purple-500",
    options: [
      "Usarla para hacer toda mi tarea",
      "Como inspiración y herramienta de apoyo",
      "Para copiar exactamente lo que me dé",
      "Solo para impresionar a otros"
    ],
    correct: 1,
    explanation: "¡Perfecto! La IA es mejor cuando la usas como inspiración y herramienta, no como reemplazo."
  }
];

const Reflection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const { playSound } = useSoundEffects();

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    setShowResult(true);

    const isCorrect = optionIndex === quizQuestions[currentQuestion].correct;

    if (isCorrect) {
      setScore(score + 1);
      playSound('success');
      toast.success('¡Respuesta correcta! 🎉');
    } else {
      playSound('error');
      toast.error('¡Inténtalo de nuevo! 💭');
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setIsQuizComplete(true);
      }
    }, 3000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsQuizComplete(false);
  };

  if (isQuizComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-4xl mx-auto"
      >
        <motion.div
          className="bg-gradient-to-r from-green-600 to-blue-600 p-8 rounded-xl shadow-2xl"
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold mb-6">🎓 ¡Taller Completado!</h2>
          <p className="text-2xl mb-6">Tu puntuación: {score}/{quizQuestions.length}</p>
          
          <motion.div 
            className="flex justify-center gap-2 mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Array.from({ length: score }).map((_, i) => (
              <FiStar key={i} color="#FACC15" size={32} />
            ))}
          </motion.div>

          <motion.div
            className="bg-black/30 p-6 rounded-lg mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="text-2xl font-bold mb-4 text-yellow-400">
              💫 &quot;La IA no reemplaza tu creatividad, la potencia.&quot;
            </p>
            <p className="text-xl">
              ¡Úsala con responsabilidad!
            </p>
          </motion.div>

          <motion.button
            onClick={resetQuiz}
            className="bg-white text-purple-600 font-bold py-3 px-8 rounded-full flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <FiHeart />
            Reiniciar reflexión
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  const currentQ = quizQuestions[currentQuestion];
  const IconComponent = currentQ.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="text-center max-w-4xl mx-auto"
    >
      <motion.h2 
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🤔 Reflexión y Cierre
      </motion.h2>
      
      <p className="text-lg text-zinc-300 mb-8">Duración: 10 minutos</p>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="bg-zinc-800 p-8 rounded-xl shadow-2xl"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <IconComponent size={48} color={currentQ.color.replace('text-', '').replace('-500', '')} />
            <div>
              <p className="text-sm text-zinc-400">Pregunta {currentQuestion + 1} de {quizQuestions.length}</p>
              <div className="w-48 bg-zinc-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-8">{currentQ.question}</h3>

          {!showResult ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="p-4 bg-zinc-900 hover:bg-zinc-700 rounded-lg text-left transition-colors"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <p>{option}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className={`p-6 rounded-lg flex items-center gap-4 ${
                selectedAnswer === currentQ.correct 
                  ? 'bg-green-500/20 border border-green-500/50' 
                  : 'bg-red-500/20 border border-red-500/50'
              }`}>
                {selectedAnswer === currentQ.correct ? (
                  <FiCheck color="#22c55e" size={36} />
                ) : (
                  <FiX color="#ef4444" size={36} />
                )}
                <p className="text-lg">
                  {selectedAnswer === currentQ.correct ? '¡Correcto!' : 'Incorrecto, pero está bien!'}
                </p>
              </div>
              
              <div className="bg-zinc-900 p-6 rounded-lg">
                <p className="text-zinc-300">{currentQ.explanation}</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Reflection;

