import { motion } from 'framer-motion';
import { Sparkle } from 'lucide-react';

const ManifestationGrid = () => {
  const images = [
    { src: '/Manifestation/1.jpg', id: 1 },
    { src: '/Manifestation/2.jpg', id: 2 },
    { src: '/Manifestation/3.jpg', id: 3 },
    { src: '/Manifestation/4.jpg', id: 4 },
    { src: '/Manifestation/5.jpg', id: 5 },
    { src: '/Manifestation/6.jpg', id: 6 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative py-20 px-4 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 px-2">
            <Sparkle className="text-rose w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
            <h2
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center"
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                color: '#8B5A6B'
              }}
            >
              The Manifestation
            </h2>
            <Sparkle className="text-rose w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
          </div>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 italic px-4">
            Dreams visualized, moments captured
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative group cursor-pointer"
              variants={itemVariants}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <motion.img
                  src={image.src}
                  alt={`Manifestation ${image.id}`}
                  className="w-full h-auto object-cover transition-transform duration-500"
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow: '0 0 0 0 rgba(232, 180, 184, 0.4)',
                  }}
                  whileHover={{
                    boxShadow: '0 0 30px 10px rgba(232, 180, 184, 0.6)',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ManifestationGrid;

