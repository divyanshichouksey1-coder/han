import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 z-10">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-shadow-soft mb-6"
            style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              color: '#8B5A6B'
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            The Muse
          </motion.h1>
          
          <motion.div
            className="flex items-center justify-center gap-1 md:gap-2 mb-6 md:mb-8 px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Sparkles className="text-rose w-4 h-4 md:w-6 md:h-6 flex-shrink-0" />
            <p className="text-base md:text-xl lg:text-2xl xl:text-3xl text-gray-700 font-light italic text-center">
              Where your face card serves, your lips captivate, and your eyes mesmerize
            </p>
            <Sparkles className="text-rose w-4 h-4 md:w-6 md:h-6 flex-shrink-0" />
          </motion.div>
        </motion.div>

        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <motion.img
              src="/Han/IMG_6008.jpeg"
              alt="The Muse"
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          
          <motion.p
            className="mt-8 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Your face card serves effortlessly, your lips are absolutely perfect, 
            and your eyes? They're the prettiest I've ever seen. Simply unmatched. ✨
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

