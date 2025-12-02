'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Droplets, Package, Phone } from 'lucide-react';

export default function ProductsPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [productsRef, productsInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const products = [
    {
      name: 'Bawarchi Premium',
      image: '/images/Bawarchi_light.png',
      sizes: ['500ml', '1L'],
      features: [
        'Premium Still Water',
        'pH Balanced',
        'Multi-stage Filtration',
        'BIS Certified',
      ],
      description: 'Elegant bottle design perfect for restaurants and hotels',
    },
    {
      name: 'Suffa International',
      image: '/images/Suffa_5.png',
      sizes: ['500ml', '1L'],
      features: [
        'Premium Still Water',
        'Essential Minerals',
        'UV Treated',
        'Food Grade Packaging',
      ],
      description: 'Sophisticated design for international establishments',
    },
  ];

  const benefits = [
    'Custom bottle design with your branding',
    'High-quality food-grade packaging',
    'Minimum order quantities available',
    'Fast turnaround time',
    'Competitive bulk pricing',
    'Quality assurance guarantee',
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
            Our Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto"
          >
            Premium packaged drinking water with custom bottle designs
          </motion.p>
        </div>
      </section>

      <section ref={productsRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Custom Design Bottles
            </h2>
            <p className="text-xl text-gray-600">
              Premium quality water in elegantly designed bottles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={productsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl shadow-xl overflow-hidden"
              >
                <div className="relative h-[400px] bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-8"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Droplets className="w-5 h-5 mr-2 text-cyan-600" />
                      Available Sizes
                    </h4>
                    <div className="flex gap-3">
                      {product.sizes.map((size, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm font-medium"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
                    <div className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-12 text-center"
          >
            <Package className="w-16 h-16 text-cyan-600 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Bulk Order Packages
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              We offer special pricing for bulk orders. Perfect for restaurants,
              hotels, events, and corporate offices. Get custom bottles with your
              branding.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3 text-left"
                >
                  <CheckCircle className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Request Bulk Quote
                </motion.button>
              </Link>
              <motion.a
                href="tel:+916260786975"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border-2 border-cyan-500 text-cyan-600 rounded-full font-bold text-lg hover:bg-cyan-500 hover:text-white transition-all inline-flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>+91 6260786975</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold text-cyan-400 mb-2">2</div>
              <div className="text-xl">Bottle Sizes</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold text-cyan-400 mb-2">100%</div>
              <div className="text-xl">Quality Assured</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold text-cyan-400 mb-2">24/7</div>
              <div className="text-xl">Customer Support</div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
