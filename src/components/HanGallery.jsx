import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const HanGallery = () => {
  const galleryItems = [
    {
      id: 1,
      src: '/Han/IMG_6005.jpeg',
      title: 'The Coolest',
      description: 'Modern elegance meets effortless style',
      layout: 'wide',
    },
    {
      id: 2,
      src: '/Han/IMG_6007.jpeg',
      title: 'Elegance',
      description: 'A silhouette that defines grace',
      layout: 'tall',
    },
    {
      id: 3,
      src: '/Han/IMG_6006.jpeg',
      title: 'Pretty in Pink',
      description: 'Beauty in its purest form',
      layout: 'wide',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative py-20 px-4 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="text-rose w-8 h-8 fill-rose/30" />
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold"
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                color: '#8B5A6B'
              }}
            >
              The 'Han' Gallery
            </h2>
            <Heart className="text-rose w-8 h-8 fill-rose/30" />
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              className={`relative group cursor-pointer ${
                item.layout === 'tall' ? 'md:row-span-2' : ''
              }`}
              variants={itemVariants}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl h-full">
                <motion.img
                  src={item.src}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    item.layout === 'tall' 
                      ? 'min-h-[300px] md:min-h-[600px]' 
                      : 'min-h-[300px] md:min-h-[400px]'
                  }`}
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                  <h3
                    className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1 md:mb-2 text-shadow-soft"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm lg:text-base opacity-90 italic">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Traditional Feature Section */}
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="text-rose w-6 h-6" />
              <h3
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
                style={{ 
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#8B5A6B'
                }}
              >
                Traditional Grace
              </h3>
              <Sparkles className="text-rose w-6 h-6" />
            </div>
            <p className="text-lg md:text-xl text-gray-600 italic mb-6">
              Where tradition meets the cutest smile
            </p>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <motion.img
              src="/Han/IMG_6009.jpeg"
              alt="Traditional Grace"
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white text-center">
              <p className="text-xl md:text-2xl font-light italic text-shadow-soft">
                A smile that lights up the world ✨
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HanGallery;

