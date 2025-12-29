import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

const InteractiveMessage = () => {
  const [showHearts, setShowHearts] = useState(false);
  const [hearts, setHearts] = useState([]);

  const createHeartBurst = () => {
    setShowHearts(true);
    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      scale: Math.random() * 0.5 + 0.5,
      rotation: Math.random() * 360,
    }));
    setHearts(newHearts);

    setTimeout(() => {
      setShowHearts(false);
      setTimeout(() => setHearts([]), 1000);
    }, 2000);
  };

  const messages = [
    {
      id: 1,
      text: "In your eyes, I found my favorite shade of beautiful",
      icon: Star,
    },
    {
      id: 3,
      text: "Your smile is the most beautiful thing I've ever seen",
      icon: Sparkles,
    },
  ];

  return (
    <section className="relative py-20 px-4 z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="glassmorphism rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-rose/10 to-cream/30 rounded-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Heart className="text-rose w-6 h-6 fill-rose/50" />
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-center"
                style={{ 
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#8B5A6B'
                }}
              >
                Moments & Memories
              </h2>
              <Heart className="text-rose w-6 h-6 fill-rose/50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 max-w-3xl mx-auto">
              {messages.map((message, index) => {
                const IconComponent = message.icon;
                return (
                  <motion.div
                    key={message.id}
                    className="glassmorphism rounded-2xl p-6 md:p-8 relative overflow-hidden group"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-rose/5 to-cream/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10 flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        <IconComponent className="text-rose w-6 h-6 fill-rose/40" />
                      </div>
                      <p
                        className="text-base md:text-lg text-gray-700 leading-relaxed italic flex-1"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {message.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div className="flex justify-center">
              <motion.button
                onClick={createHeartBurst}
                className="relative px-8 py-4 bg-gradient-to-r from-rose to-dusty-pink text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center gap-1 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Our Future</span>
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-sm font-normal opacity-90">Click here</span>
                
                {/* Button glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-white/20"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>
            </motion.div>

            {/* Heart burst animation */}
            <AnimatePresence>
              {showHearts && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  {hearts.map((heart) => (
                    <motion.div
                      key={heart.id}
                      className="absolute"
                      initial={{
                        x: 0,
                        y: 0,
                        scale: 0,
                        opacity: 1,
                        rotate: heart.rotation,
                      }}
                      animate={{
                        x: heart.x,
                        y: heart.y,
                        scale: heart.scale,
                        opacity: [1, 1, 0],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 2,
                        ease: 'easeOut',
                      }}
                    >
                      <Heart
                        className="text-rose fill-rose"
                        size={30}
                        style={{
                          filter: 'drop-shadow(0 2px 4px rgba(232, 180, 184, 0.5))',
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveMessage;

