'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiImage, FiMusic, FiFastForward, FiGlobe, FiPlay, FiRotateCcw } from 'react-icons/fi';
import { useState } from 'react';
import toast from 'react-hot-toast';

const prompts = [
  {
    text: "Explícame qué son las fracciones como si tuviera 10 años",
    response: "¡Imagínate que tienes una pizza! 🍕 Si la cortas en 4 pedazos iguales y comes 1 pedazo, has comido 1/4 de la pizza. El número de abajo (4) son todos los pedazos, y el de arriba (1) es lo que te comiste. ¡Así funcionan las fracciones!",
    category: "educativo"
  },
  {
    text: "Haz una historia de 5 líneas sobre un dragón que juega fútbol",
    response: "🐉 Había una vez un dragón llamado Fuego que amaba el fútbol.\nTodos los días practicaba con su cola como si fuera su pie favorito.\nUn día lo invitaron al equipo de su pueblo.\nEn el primer partido, sin querer, quemó la pelota con su aliento.\n¡Pero el árbitro dijo que era gol porque nunca había visto nada igual!",
    category: "creativo"
  },
  {
    text: "Invéntate una receta rara con papas y chocolate",
    response: "🥔🍫 **Papas Chocolateadas Crujientes:**\n1. Corta papas en chips finos\n2. Fríelas hasta que estén doradas\n3. Derrite chocolate negro con un poquito de sal\n4. Baña las papas calientes en chocolate\n5. ¡Espolvorea cacao en polvo encima!\n*Tip: La combinación salado-dulce está de moda*",
    category: "culinario"
  }
];

const Workshop = () => {
  const [activeBlock, setActiveBlock] = useState(0);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [showResponse, setShowResponse] = useState(false);

  const handlePromptTest = () => {
    setShowResponse(true);
    toast.success('¡Prompt ejecutado! 🤖');
    
    setTimeout(() => {
      setShowResponse(false);
    }, 8000);
  };

  const nextPrompt = () => {
    setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
    setShowResponse(false);
  };

  const blocks = [
    {
      title: "¿Qué es la IA?",
      subtitle: "No es magia, son datos + algoritmos",
      content: [
        { icon: FiMessageCircle, text: "ChatGPT: conversación inteligente", color: "text-blue-400" },
        { icon: FiImage, text: "DALL·E: crea imágenes increíbles", color: "text-green-400" },
        { icon: FiMusic, text: "Suno AI: compone música", color: "text-yellow-400" },
        { icon: FiFastForward, text: "Boston Dynamics: robots que caminan", color: "text-red-400" },
      ]
    },
    {
      title: "Prompting",
      subtitle: "Cómo hablar con la IA",
      isInteractive: true
    },
    {
      title: "IA en tu vida",
      subtitle: "Herramientas para adolescentes",
      content: [
        { icon: FiImage, text: "Imgflip: crear memes divertidos", color: "text-purple-400" },
        { icon: FiMusic, text: "Suno AI: generar música", color: "text-pink-400" },
        { icon: FiGlobe, text: "DeepL: traducción avanzada", color: "text-cyan-400" },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="text-center max-w-6xl mx-auto"
    >
      <motion.h2 
        className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        🚀 Desarrollo del Taller
      </motion.h2>
      
      <p className="text-xl text-zinc-300 mb-8">Duración: 30-45 minutos</p>

      {/* Selector de bloques */}
      <div className="flex justify-center gap-4 mb-8">
        {blocks.map((block, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveBlock(index)}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeBlock === index 
                ? 'bg-purple-600 text-white shadow-lg scale-105' 
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Bloque {index + 1}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeBlock}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
          className="bg-zinc-800 p-8 rounded-xl shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-2">{blocks[activeBlock].title}</h3>
          <p className="text-lg text-zinc-400 mb-6">{blocks[activeBlock].subtitle}</p>

          {activeBlock === 1 ? (
            // Bloque interactivo de Prompting
            <div className="space-y-6">
              <div className="bg-zinc-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4 text-purple-400">🎯 Reglas de oro:</h4>
                <ul className="text-left space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <strong>Sé específico:</strong> {"Explica como si tuviera 10 años"}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <strong>Da contexto:</strong> {"Soy estudiante de secundaria"}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <strong>Pide mejoras:</strong> {"Hazlo más divertido"}
                  </li>
                </ul>

              </div>

              <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4">🧪 Probemos un prompt:</h4>
                
                <div className="bg-black/30 p-4 rounded-lg mb-4 text-left">
                  <p className="text-green-400 font-mono text-sm mb-2">PROMPT:</p>
                  <p className="text-white">{"\"" + prompts[currentPromptIndex].text + "\""}</p>
                </div>

                <div className="flex gap-4 justify-center mb-4">
                  <motion.button
                    onClick={handlePromptTest}
                    disabled={showResponse}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-6 py-3 rounded-full font-bold flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiPlay /> {showResponse ? 'Procesando...' : 'Ejecutar'}
                  </motion.button>
                  
                  <motion.button
                    onClick={nextPrompt}
                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-bold flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiRotateCcw /> Otro prompt
                  </motion.button>
                </div>

                {showResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-black/30 p-4 rounded-lg text-left"
                  >
                    <p className="text-blue-400 font-mono text-sm mb-2">RESPUESTA DE LA IA:</p>
                    <div className="text-white whitespace-pre-line">
                      {prompts[currentPromptIndex].response}
                    </div>
                    <span className="inline-block mt-2 px-3 py-1 bg-purple-600 rounded-full text-xs">
                      Categoría: {prompts[currentPromptIndex].category}
                    </span>
                  </motion.div>
                )}
              </div>
            </div>
          ) : (
            // Bloques normales con contenido
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blocks[activeBlock].content?.map((item, index) => {
                const IconComponent = item.icon as React.ComponentType<{ className?: string }>;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-zinc-900 rounded-lg hover:bg-zinc-700 transition-colors"
                  >
                    <IconComponent className={`text-3xl ${item.color}`} />
                    <p className="text-left">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Workshop;

