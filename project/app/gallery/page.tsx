'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function GalleryPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [galleryRef, galleryInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    { src: '/images/Bawarchi_light.png', alt: 'Bawarchi Premium Water Bottles', category: 'Products' },
    { src: '/images/Suffa_5.png', alt: 'Suffa International Water Bottles', category: 'Products' },
    { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', alt: 'Pure Water Drop', category: 'Quality' },
    { src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800', alt: 'Production Facility', category: 'Facility' },
    { src: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', alt: 'Water Bottles Display', category: 'Products' },
    { src: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800', alt: 'Restaurant Service', category: 'Service' },
    { src: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=800', alt: 'Quality Testing', category: 'Quality' },
    { src: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800', alt: 'Sustainable Packaging', category: 'Sustainability' },
    { src: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=800', alt: 'Delivery Service', category: 'Service' },
  ];

  return (
    <main >
      <section
        ref={heroRef}
        className="relative py-32 bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800 text-white"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920')] bg-cover bg-center opacity-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl font-bold mb-6"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto"
          >
            Explore our products, facilities, and commitment to quality
          </motion.p>
        </div>
      </section>

      <section ref={galleryRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={galleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Collection
            </h2>
            <p className="text-xl text-gray-600">
              A visual journey through AquaPure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={galleryInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative h-80 bg-gray-100 rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-cyan-500 text-white text-sm font-medium rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="text-white font-medium">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-cyan-400 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-6xl w-full h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <span className="inline-block px-3 py-1 bg-cyan-500 text-white text-sm font-medium rounded-full mb-2">
                {galleryImages[selectedImage].category}
              </span>
              <p className="text-white text-lg font-medium">
                {galleryImages[selectedImage].alt}
              </p>
            </div>
          </motion.div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedImage
                    ? 'bg-cyan-500 w-8'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}

      <section className="py-20 bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Want to See More?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Visit us or contact our team to learn more about our products and facilities
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
