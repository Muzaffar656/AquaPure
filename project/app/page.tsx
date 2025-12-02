'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import aqua from '../public/images/aqua.png'
import { Droplets, Award, Leaf, Shield, Truck, Phone, CheckCircle } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export default function Home() {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [productsRef, productsInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [whyRef, whyInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const features = [
    {
      icon: Droplets,
      title: '100% Pure Water',
      description: 'Multi-stage filtration ensures the purest drinking water',
    },


   
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery to your doorstep',
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Always available to serve your hydration needs',
    },
  ];

  const benefits = [
    'Premium quality packaged drinking water',
    'Available in 500ml and 1L bottles',
    'Custom bottle designs for restaurants & hotels',
    'Bulk order packages with competitive pricing',
    'ISO certified production facility',
    'Regular quality testing and monitoring',
  ];

  return (
    <main className="overflow-hidden">
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920')] bg-cover bg-center opacity-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Pure Water, Pure Life
            </motion.h1>
            <motion.p
              className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Experience the finest packaged drinking water crafted for your health and wellness
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
                >
                  View Products
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all"
                >
                  Get Bulk Quote
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      <section ref={featuresRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Why Choose AquaPure?
            </h2>
            <p className="text-xl text-gray-600">
              We deliver excellence in every drop
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mb-4"
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* How To Order */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-600 uppercase mb-2">
              Get Started
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              How To Order
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Three simple steps to get your custom water bottles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: '01',
                title: 'Submit A Quote',
                image:"https://watergram.in/wp-content/uploads/2023/07/asdas.png",
                desc: 'Tell us your requirements and bottle quantities in our quick form.',
              },
              {
                step: '02',
                title: 'Approve Designs',
                image:'https://watergram.in/wp-content/uploads/2023/06/Costumization-lebal.png',
                desc: 'Review the label and bottle mockups and confirm final pricing.',
              },
              {
                step: '03',
                title: 'Place Your Order',
                desc: 'Confirm your order and schedule fast delivery to your doorstep.',
                image:"https://watergram.in/wp-content/uploads/2023/07/3.png"
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Circle image placeholder – you can replace with real Image */}
                <div className="w-56 h-56 rounded-full  flex items-center justify-center mb-10">
                  {/* <Droplets className="w-14 h-14 text-white" /> */}
                  <img src={item.image} className='w-full h-full' alt="step-1" />
                </div>

                {/* Step badge */}
                <div className=" flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg border border-cyan-500">
                  <span className="text-sm font-semibold text-cyan-600">
                    {item.step}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 max-w-xs mx-auto">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Get A Quote
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      <section ref={productsRef} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Premium Bottles
            </h2>
            <p className="text-xl text-gray-600">
              Custom designed bottles for your business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={productsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden"
            >
              <Image
                src="/images/Bawarchi_light.png"
                alt="Premium Water Bottles"
                fill
                className="object-contain p-8"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={productsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Available Sizes
              </h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-lg text-gray-700">500ml - Perfect for personal use</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-lg text-gray-700">1L - Ideal for family sharing</span>
                </div>
              </div>
              <Link href="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  View All Products
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Glass Bottles / Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-600 uppercase mb-2">
              Premium
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
              Glass Bottles
            </h2>
          </motion.div>

          {/* Big split layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-80 sm:h-[420px] lg:h-[520px]"
            >
              <Image
                src={aqua}// <- replace with your image
                alt="Premium glass water bottle"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Right: 4 feature blocks (2x2) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2"
            >
              {/* Top-left */}
              <div className="flex flex-col items-center text-center px-8 py-10 bg-slate-50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 mb-1">
                  Premium
                </p>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Glass Bottle
                </h3>
                <p className="text-sm text-gray-600 max-w-xs">
                  Designed with precision using high‑quality glass and a focus on sustainability.
                </p>
              </div>

              {/* Top-right */}
              <div className="flex flex-col items-center text-center px-8 py-10 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70 mb-1">
                  Nutritious
                </p>
                <h3 className="text-lg font-semibold mb-2">
                  Water
                </h3>
                <p className="text-sm text-white/90 max-w-xs">
                  Enriched and carefully treated so every sip is fresh and revitalizing.
                </p>
              </div>

              {/* Bottom-left */}
              <div className="flex flex-col items-center text-center px-8 py-10 bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70 mb-1">
                  Efficient
                </p>
                <h3 className="text-lg font-semibold mb-2">
                  Automation
                </h3>
                <p className="text-sm text-white/90 max-w-xs">
                  State‑of‑the‑art automated plants that keep your water safe from human contact.
                </p>
              </div>

              {/* Bottom-right */}
              <div className="flex flex-col items-center text-center px-8 py-10 bg-slate-50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 mb-1">
                  Completely
                </p>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Eco‑Friendly
                </h3>
                <p className="text-sm text-gray-600 max-w-xs">
                  Reusable glass bottles that support a cleaner, greener environment.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={whyRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={whyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Premium Quality Assured
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                At AquaPure, we are committed to delivering the highest quality
                packaged drinking water. Our state-of-the-art facility ensures
                every bottle meets international standards.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={whyInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={whyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[500px] bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl shadow-2xl overflow-hidden"
            >
              <Image
                src="/images/Suffa_5.png"
                alt="Custom Bottle Design"
                fill
                className="object-contain p-8"
              />
            </motion.div>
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
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to Order?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Get custom designed bottles for your restaurant or business.
              Contact us for bulk orders and special pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
              <motion.a
                href="tel:+916260786975"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all inline-flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>+91 6260786975</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
