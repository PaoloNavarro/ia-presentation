'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiImage, FiMusic, FiFastForward, FiPlay, FiRotateCcw } from 'react-icons/fi';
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
  },
  {
    text: "Escribe un código Python simple para calcular el área de un círculo",
    response: "```python\nimport math\n\ndef area_circulo(radio):\n    return math.pi * radio ** 2\n\n# Ejemplo de uso\nradio = 5\narea = area_circulo(radio)\nprint(f'El área del círculo con radio {radio} es {area:.2f}')\n```\n\nEste código usa la fórmula A = πr² para calcular el área.",
    category: "programación"
  },
  {
    text: "Diseña un plan de estudio semanal para aprender inglés básico",
    response: "📚 **Plan de Estudio Semanal para Inglés Básico:**\n\n**Lunes:** Vocabulario diario (saludos, números)\n**Martes:** Gramática básica (verbo 'to be')\n**Miércoles:** Práctica de conversación (diálogos simples)\n**Jueves:** Lectura de textos cortos\n**Viernes:** Escritura (frases simples)\n**Sábado:** Repaso y juegos interactivos\n**Domingo:** Descanso y reflexión\n\n*Consejo: Dedica 30-45 minutos diarios y usa apps como Duolingo*",
    category: "educativo"
  },
  {
    text: "Crea un meme sobre estudiantes procrastinando",
    response: "🎭 **Meme Idea:**\n\nImagen superior: Estudiante mirando el reloj a las 2 AM\nTexto: 'Mañana empiezo temprano con los deberes'\n\nImagen inferior: Misma escena a las 6 AM\nTexto: '5 minutos más...'\n\n*Usa Imgflip o similar para crearlo*",
    category: "humor"
  },
  {
    text: "Traduce al inglés: 'La inteligencia artificial está cambiando el mundo'",
    response: "'The artificial intelligence is changing the world'\n\n*Traducción precisa: 'Artificial intelligence is changing the world'*",
    category: "traducción"
  }
];

const Workshop = () => {
  const [activeBlock, setActiveBlock] = useState(0);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [showResponse, setShowResponse] = useState(false);
  const [promptParts, setPromptParts] = useState<string[]>([]);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState(0);

  const promptTemplates = [
    {
      title: "Plan de Ahorro",
      blocks: [
        { text: "Crea un plan de ahorro", explanation: "Acción + Tipo de contenido: indica qué hacer y qué generar", category: "ACCIÓN" },
        { text: "con salario de $310", explanation: "Condición económica: especifica el ingreso disponible", category: "CONDICIÓN" },
        { text: "en El Salvador", explanation: "Contexto geográfico: ubicación y realidad local", category: "CONTEXTO" },
        { text: "para una persona joven", explanation: "Público objetivo: características demográficas", category: "PÚBLICO" },
        { text: "con gastos básicos", explanation: "Condiciones adicionales: nivel de vida", category: "CONDICIÓN" },
        { text: "en formato de tabla", explanation: "Formato de salida: presentación visual estructurada", category: "FORMATO" },
        { text: "detallado por meses", explanation: "Profundidad y organización: nivel de detalle y temporalidad", category: "DETALLE" },
        { text: "incluyendo emergencias", explanation: "Elementos adicionales: aspectos de seguridad", category: "ELEMENTOS" },
        { text: "y consejos prácticos", explanation: "Información extra: utilidad y aplicabilidad", category: "INFORMACIÓN" }
      ]
    },
    {
      title: "Receta de Arroz con Pollo",
      blocks: [
        { text: "Crea una receta", explanation: "Acción: indica qué hacer", category: "ACCIÓN" },
        { text: "de arroz con pollo", explanation: "Tipo de contenido: plato específico", category: "CONTENIDO" },
        { text: "tradicional salvadoreña", explanation: "Contexto cultural: estilo específico", category: "CONTEXTO" },
        { text: "para 4 personas", explanation: "Público objetivo: cantidad de porciones", category: "PÚBLICO" },
        { text: "con ingredientes locales", explanation: "Condición: disponibilidad de materiales", category: "CONDICIÓN" },
        { text: "en formato paso a paso", explanation: "Formato de salida: estructura secuencial", category: "FORMATO" },
        { text: "con tiempos de cocción", explanation: "Detalle: información temporal", category: "DETALLE" },
        { text: "incluyendo tips de cocina", explanation: "Elementos adicionales: consejos prácticos", category: "ELEMENTOS" },
        { text: "y valor nutricional", explanation: "Información extra: datos adicionales", category: "INFORMACIÓN" }
      ]
    },
    {
      title: "Página Web con HTML",
      blocks: [
        { text: "Crea una página web", explanation: "Acción: indica qué hacer", category: "ACCIÓN" },
        { text: "sencilla con HTML", explanation: "Tipo de contenido: tecnología específica", category: "CONTENIDO" },
        { text: "para principiantes", explanation: "Público objetivo: nivel de experiencia", category: "PÚBLICO" },
        { text: "con estructura básica", explanation: "Condición: complejidad limitada", category: "CONDICIÓN" },
        { text: "en El Salvador", explanation: "Contexto geográfico: ubicación", category: "CONTEXTO" },
        { text: "con código comentado", explanation: "Formato: explicaciones incluidas", category: "FORMATO" },
        { text: "incluyendo CSS básico", explanation: "Elementos adicionales: estilos", category: "ELEMENTOS" },
        { text: "y responsive", explanation: "Detalle: adaptabilidad", category: "DETALLE" },
        { text: "con ejemplos prácticos", explanation: "Información extra: casos de uso", category: "INFORMACIÓN" }
      ]
    },
    {
      title: "Cuestionarios de Estudio",
      blocks: [
        { text: "Genera cuestionarios", explanation: "Acción: indica qué hacer", category: "ACCIÓN" },
        { text: "de estudio interactivos", explanation: "Tipo de contenido: propósito educativo", category: "CONTENIDO" },
        { text: "para estudiantes de secundaria", explanation: "Público objetivo: nivel educativo", category: "PÚBLICO" },
        { text: "sobre matemáticas básicas", explanation: "Tema específico: materia", category: "CONTEXTO" },
        { text: "con 10 preguntas", explanation: "Condición: cantidad limitada", category: "CONDICIÓN" },
        { text: "en formato múltiple choice", explanation: "Formato: tipo de preguntas", category: "FORMATO" },
        { text: "con explicaciones detalladas", explanation: "Elementos adicionales: respuestas", category: "ELEMENTOS" },
        { text: "diferentes niveles", explanation: "Detalle: gradación de dificultad", category: "DETALLE" },
        { text: "y retroalimentación inmediata", explanation: "Información extra: respuestas instantáneas", category: "INFORMACIÓN" }
      ]
    },
    {
      title: "Diseño de Logo",
      blocks: [
        { text: "Diseña un logo", explanation: "Acción: indica qué hacer", category: "ACCIÓN" },
        { text: "para el taller de IA", explanation: "Tipo de contenido: propósito específico", category: "CONTENIDO" },
        { text: "moderno y minimalista", explanation: "Estilo: características visuales", category: "ESTILO" },
        { text: "con colores azul y púrpura", explanation: "Condición: paleta de colores", category: "CONDICIÓN" },
        { text: "en El Salvador", explanation: "Contexto geográfico: ubicación", category: "CONTEXTO" },
        { text: "en formato vectorial", explanation: "Formato: tipo de archivo", category: "FORMATO" },
        { text: "incluyendo variaciones", explanation: "Elementos adicionales: versiones", category: "ELEMENTOS" },
        { text: "para redes sociales", explanation: "Detalle: usos específicos", category: "DETALLE" },
        { text: "con guía de uso", explanation: "Información extra: instrucciones", category: "INFORMACIÓN" }
      ]
    }
  ];

  const availableBlocks = promptTemplates[selectedPrompt].blocks;

  const handleDragStart = (e: React.DragEvent, item: {text: string, explanation: string}) => {
    setDraggedItem(item.text);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem) {
      setPromptParts(prev => [...prev, draggedItem]);
      const block = availableBlocks.find(b => b.text === draggedItem);
      if (block) {
        toast.success(`¡Agregaste ${block.category} al prompt!`, {
          duration: 2000,
          icon: '🧩'
        });
      }
      setDraggedItem(null);
    }
  };

  const removePart = (index: number) => {
    setPromptParts(prev => prev.filter((_, i) => i !== index));
  };

  const testCustomPrompt = () => {
    toast.success('¡Prompt personalizado ejecutado! 🤖');
    setShowResponse(true);
    setTimeout(() => setShowResponse(false), 8000);
  };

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
      title: "¿Qué es un Prompt?",
      subtitle: "Entendiendo cómo comunicarte con la IA",
      isInteractive: true
    },
    {
      title: "Constructor de Prompts",
      subtitle: "Arrastra y suelta para crear tu prompt",
      isInteractive: true
    },
    {
      title: "Herramientas de IA",
      subtitle: "Explora estas poderosas herramientas",
      content: [
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/2048px-ChatGPT_logo.svg.png", text: "ChatGPT - Conversaciones inteligentes", url: "https://chat.openai.com/" },
        { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Google_Gemini_logo.svg/1024px-Google_Gemini_logo.svg.png", text: "Gemini - IA multimodal de Google", url: "https://gemini.google.com/" },
        { logo: "https://suno.ai/favicon.ico", text: "Suno AI - Genera música con IA", url: "https://suno.ai/" },
        { logo: "https://deepseek-espanol.chat/wp-content/uploads/2025/05/eepseek-espanol-logo.webp", text: "DeepSeek - IA de código abierto", url: "https://platform.deepseek.com/" },
        { logo: "https://assets.bitdegree.org/images/midjourney-review-logo-square.png?tr=w-250", text: "Midjourney - Crea arte con IA", url: "https://www.midjourney.com/" },
        { logo: "https://www.iebschool.com/hub/wp-content/uploads/2024/07/logodalle.png", text: "DALL·E - Genera imágenes", url: "https://openai.com/dall-e-3/" },
      ]
    },
    {
      title: "Prompts No Recomendados",
      subtitle: "Cosas que NO debes hacer con IA",
      isInteractive: true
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
            // Explicación y simulación de Prompts
            <div className="space-y-6">
              <div className="bg-blue-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4 text-blue-400">🤖 ¿Qué es un Prompt?</h4>
                  <p className="text-left mb-4">
                    Un prompt es la instrucción que le das a la Inteligencia Artificial para que sepa exactamente qué hacer. 
                    Es como darle una receta clara a un chef: si eres específico, obtendrás mejores resultados.
                  </p>
                <div className="bg-black/30 p-4 rounded-lg">
                  <h5 className="text-lg font-bold mb-2 text-green-400">💡 Ejemplo simple:</h5>
                       <p className="text-white mb-2">
                    <strong>Prompt malo:</strong> &quot;Escribe algo&quot;
                  </p>
                  <p className="text-white">
                    <strong>Prompt bueno:</strong> &quot;Escribe un poema de 4 versos sobre la naturaleza, en estilo romántico, para niños de 8 años&quot;
                  </p>

                </div>
              </div>

          <div className="bg-purple-900 p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-4 text-purple-400">
                🎯 Elementos clave de un buen prompt:
              </h4>
              <ul className="text-left space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <strong>ACCIÓN:</strong> Qué quieres que haga la IA (crear, explicar, analizar, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <strong>CONTEXTO:</strong> Información de fondo (ubicación, tiempo, situación específica)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  <strong>CONDICIÓN:</strong> Restricciones o parámetros específicos (presupuesto, límites, requisitos)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <strong>PÚBLICO:</strong> Para quién va dirigido (edad, nivel, características)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <strong>FORMATO:</strong> Cómo quieres que se presente (lista, tabla, párrafo, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  <strong>DETALLE:</strong> Nivel de profundidad y organización (ej: &quot;detallado por meses&quot;, &quot;con ejemplos&quot;)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  <strong>ELEMENTOS:</strong> Componentes adicionales a incluir (ej: &quot;incluyendo emergencias&quot;, &quot;con gráficos&quot;)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  <strong>INFORMACIÓN:</strong> Tipo de datos o conocimientos adicionales (ej: &quot;consejos prácticos&quot;, &quot;datos actualizados&quot;)
                </li>
              </ul>
            </div>


              <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4">🧪 Practica con prompts:</h4>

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
          ) : activeBlock === 2 ? (
            // Constructor de Prompts con drag and drop
            <div className="space-y-6">
              <div className="bg-green-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4 text-green-400">🧩 Constructor de Prompts</h4>
                <div className="flex justify-between items-center mb-4">
                  <p>Arrastra los bloques para construir: <strong>{promptTemplates[selectedPrompt].title}</strong></p>
                  <motion.button
                    onClick={() => {
                      setSelectedPrompt((prev) => (prev + 1) % promptTemplates.length);
                      setPromptParts([]);
                      setShowResponse(false);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    🔄 Probar otro prompt
                  </motion.button>
                </div>

                {/* Área de construcción del prompt */}
                <div
                  className="min-h-20 bg-black/30 p-4 rounded-lg border-2 border-dashed border-gray-600 mb-4"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <p className="text-gray-400 mb-2">Tu prompt:</p>
                  <div className="flex flex-wrap gap-2">
                    {promptParts.map((part, index) => (
                      <motion.span
                        key={index}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="inline-block bg-purple-600 text-white px-3 py-1 rounded-full cursor-pointer hover:bg-purple-700"
                        onClick={() => removePart(index)}
                        title="Haz clic para eliminar"
                      >
                        {part}
                      </motion.span>
                    ))}
                  </div>
                  {promptParts.length === 0 && <p className="text-gray-500 italic">Arrastra bloques aquí...</p>}
                </div>

                {/* Bloques disponibles */}
                <div className="mb-4">
                  <p className="text-gray-300 mb-2">Bloques disponibles:</p>
                  <div className="flex flex-wrap gap-2">
                    {availableBlocks.map((block, index) => (
                      <motion.div
                        key={index}
                        draggable
                        onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent, block)}
                        className="bg-blue-600 text-white px-3 py-1 rounded-full cursor-move hover:bg-blue-700 select-none"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        title={block.explanation}
                      >
                        {block.text}
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <motion.button
                    onClick={testCustomPrompt}
                    disabled={promptParts.length === 0 || showResponse}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-6 py-3 rounded-full font-bold flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiPlay /> Probar Prompt
                  </motion.button>

                  <motion.button
                    onClick={() => setPromptParts([])}
                    className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-bold flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Limpiar
                  </motion.button>
                </div>

                {showResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-black/30 p-4 rounded-lg text-left mt-4"
                  >
                    <p className="text-green-400 font-mono text-sm mb-2">🎯 TU PROMPT COMPLETO:</p>
                    <textarea
                      className="w-full bg-gray-800 text-white p-3 rounded border border-gray-600 font-mono text-sm"
                      rows={4}
                      value={promptParts.join(' ')}
                      readOnly
                    />
                    <div className="flex gap-2 mt-3">
                      <motion.button
                        onClick={() => {
                          navigator.clipboard.writeText(promptParts.join(' '));
                          toast.success('¡Prompt copiado al portapapeles!', { duration: 2000 });
                        }}
                        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-bold text-sm flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        📋 Copiar Prompt
                      </motion.button>
                      <motion.button
                        onClick={() => window.open('https://chat.openai.com/', '_blank')}
                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold text-sm flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        🤖 Probar en ChatGPT
                      </motion.button>
                    </div>
                    <p className="text-gray-400 text-xs mt-2">
                      Copia este prompt y pégalo en cualquier modelo de IA para obtener resultados similares.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          ) : activeBlock === 4 ? (
            // Prompts No Recomendados
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-orange-900 to-yellow-900 p-6 rounded-lg">
                <h4 className="text-xl font-bold mb-4 text-orange-300">⚠️ Prompts No Recomendados</h4>
                <p className="mb-6 text-orange-100">La IA es una herramienta poderosa, pero hay cosas que NO debes hacer. Aquí te explicamos por qué:</p>

                <div className="space-y-4">
                  <motion.div
                    className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-md"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                      <span className="text-red-500">🚫</span> Compartir datos bancarios o información sensible
                    </h5>
                    <p className="text-sm text-gray-800">La IA puede almacenar datos y no siempre garantiza privacidad total. Nunca compartas contraseñas, números de cuenta o información personal sensible.</p>
                  </motion.div>

                  <motion.div
                    className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-md"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                      <span className="text-red-500">🚫</span> Pedir que haga tareas escolares completas
                    </h5>
                    <p className="text-sm text-gray-800">Usar IA para hacer deberes completos impide tu aprendizaje. Está bien pedir ayuda para entender conceptos, pero no para copiar trabajo ajeno.</p>
                  </motion.div>

                  <motion.div
                    className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-md"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                      <span className="text-red-500">🚫</span> Solicitar proyectos completos sin aprendizaje
                    </h5>
                    <p className="text-sm text-gray-800">Pedir que la IA haga proyectos enteros (como tesis, aplicaciones completas) sin participar en el proceso no te ayuda a desarrollar habilidades reales.</p>
                  </motion.div>

                  <motion.div
                    className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-md"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                      <span className="text-red-500">🚫</span> Crear contenido falso o engañoso
                    </h5>
                    <p className="text-sm text-gray-800">No uses IA para generar noticias falsas, deepfakes o contenido que pueda dañar a otros. La desinformación es un problema serio.</p>
                  </motion.div>

                  <motion.div
                    className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-md"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h5 className="font-bold text-black mb-2 flex items-center gap-2">
                      <span className="text-red-500">🚫</span> Violación de derechos de autor
                    </h5>
                    <p className="text-sm text-gray-800">No pidas que copie trabajos de otros autores o cree contenido idéntico. Respeta la propiedad intelectual y fomenta la originalidad.</p>
                  </motion.div>
                </div>

                <motion.div
                  className="mt-6 p-4 bg-gradient-to-r from-green-900 to-blue-900 rounded-lg"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <h5 className="font-bold text-green-300 mb-2 flex items-center gap-2">
                    <span className="text-yellow-400">💡</span> Recuerda:
                  </h5>
                  <p className="text-sm text-green-100">La IA debe ser tu aliada para aprender y crear, no para reemplazar tu esfuerzo y creatividad. ¡Usa la tecnología de manera responsable! 🤝</p>
                </motion.div>
              </div>
            </div>
          ) : (
            // Bloques normales con contenido
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blocks[activeBlock].content?.map((item, index) => {
                const hasLogo = 'logo' in item;
                const hasUrl = 'url' in item;
                const IconComponent = !hasLogo && 'icon' in item ? item.icon as React.ComponentType<{ className?: string }> : null;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 p-4 bg-zinc-900 rounded-lg transition-colors ${hasUrl ? 'hover:bg-zinc-700 cursor-pointer' : 'hover:bg-zinc-800'}`}
                    onClick={hasUrl ? () => window.open(item.url, '_blank') : undefined}
                  >
                    {hasLogo ? (
                      <img src={item.logo} alt="Logo" className="w-8 h-8 rounded" />
                    ) : IconComponent ? (
                      <IconComponent className={`text-3xl ${'color' in item ? item.color : ''}`} />
                    ) : null}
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

