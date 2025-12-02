'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Eye, Award, Users, Factory, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [storyRef, storyInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [valuesRef, valuesInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide premium quality packaged drinking water that promotes health and wellness for everyone.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become the most trusted water brand by delivering purity, quality, and sustainability in every bottle.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Quality, transparency, customer satisfaction, and environmental responsibility guide everything we do.',
    },
  ];

  const features = [
    {
      icon: Factory,
      title: 'State-of-the-Art Facility',
      description: 'Our ISO-certified production facility uses advanced filtration and purification technology.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Every batch undergoes rigorous testing to meet national and international quality standards.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'We prioritize customer satisfaction with reliable service and premium quality products.',
    },
  ];

  return (
    <main >
      <section
        ref={heroRef}
        className="relative py-32 bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800 text-white"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920')] bg-cover bg-center opacity-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl font-bold mb-6"
          >
            About AquaPure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto"
          >
            Delivering purity, quality, and trust in every bottle
          </motion.p>
        </div>
      </section>

      <section ref={storyRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  AquaPure was founded with a simple yet powerful mission: to provide
                  everyone with access to pure, safe, and healthy drinking water. We
                  understand that water is not just a necessity but a fundamental right.
                </p>
                <p>
                  Our journey began with a commitment to quality and innovation. We
                  invested in state-of-the-art purification technology and implemented
                  rigorous quality control measures to ensure every bottle of AquaPure
                  water meets the highest standards.
                </p>
                <p>
                  Today, we serve thousands of households, restaurants, and businesses
                  across the region, providing custom bottle designs and bulk packaging
                  solutions tailored to each client's unique needs.
                </p>
                <p>
                  At AquaPure, we believe in sustainability. Our eco-friendly packaging
                  and responsible sourcing practices reflect our commitment to protecting
                  the environment for future generations.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[500px] bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800')] bg-cover bg-center" />
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Mission, Vision & Values
            </h2>
            <p className="text-xl text-gray-600">
              Guided by purpose, driven by excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-4"
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-lg"
              >
                <feature.icon className="w-12 h-12 text-cyan-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Join the AquaPure Family</h2>
            <p className="text-xl mb-8 text-blue-100">
              Experience the difference of premium quality water. Contact us today
              to learn more about our products and services.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Get in Touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
