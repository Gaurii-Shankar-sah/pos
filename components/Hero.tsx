// components/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Store, ShoppingBag, Building, Coffee, Gift, TrendingUp } from 'lucide-react'
import Button from './ui/Button'
import Container from './ui/Container'

const businessTypes = [
  { icon: Store, label: 'Small Business', description: 'Perfect for startups and local shops' },
  { icon: ShoppingBag, label: 'Retail Store', description: 'Manage single or multiple locations' },
  { icon: Building, label: 'Supermarket', description: 'Scale your grocery operations' },
  { icon: Coffee, label: 'Café & Restaurant', description: 'Streamline food service' },
  { icon: Gift, label: 'Boutique', description: 'Elevate specialty retail' },
  { icon: TrendingUp, label: 'Multi-store Chain', description: 'Centralized multi-location control' },
]

const features = [
  'No credit card required',
  '14-day free trial',
  'Full feature access',
  '24/7 support included',
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 lg:pt-36 pb-20 lg:pb-28">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-gradient-to-r from-primary-500/5 to-accent-500/5 blur-3xl" />
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500/10 to-accent-500/10 px-4 py-2 mb-6"
            >
              <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                🚀 Trusted by 2,500+ retailers worldwide
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="block text-gray-900 dark:text-white">
                Modern POS for
              </span>
              <span className="block mt-2 bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 bg-clip-text text-transparent bg-size-200 animate-gradient">
                Multi-store Retailers
              </span>
            </h1>

            <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Whether you're a small business, retailer, supermarket, or growing chain,
              manage all your stores from one powerful dashboard. Start free today.
            </p>

            {/* Features list */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center space-x-2"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  href="#contact"
                  variant="primary"
                  size="lg"
                  className="group bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  href="#contact"
                  variant="secondary"
                  size="lg"
                  className="border-gray-300 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500"
                >
                  Book a Demo
                </Button>
              </motion.div>
            </div>

            {/* Trust indicators */}
            <div className="mt-12">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                TRUSTED BY INDUSTRY LEADERS
              </p>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-white">4.9/5</span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-green-600">99.9%</span> Uptime
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">24/7</span> Support
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right content - Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-xl">
              {/* Floating device mockup */}
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-1 shadow-2xl">
                {/* Device frame */}
                <div className="relative overflow-hidden rounded-2xl">
                  {/* Device header */}
                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="h-2 w-2 rounded-full bg-red-500" />
                        <div className="h-2 w-2 rounded-full bg-yellow-500" />
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                      </div>
                      <div className="h-1.5 w-16 rounded-full bg-gray-700" />
                    </div>
                  </div>
                  
                  {/* Mockup content */}
                  <div
                    data-image-slot="hero-mockup-1"
                    className="h-64 bg-gradient-to-br from-primary-900/30 to-accent-900/30 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">$12,450</div>
                        <div className="text-gray-300">Today's Sales</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl shadow-xl"
                >
                  <div className="absolute inset-0 flex items-center justify-center text-white font-bold">
                    +45%
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl p-4"
                >
                  <div className="h-full w-full bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-900/30 dark:to-accent-900/30 rounded-lg" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Business Types Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 lg:mt-28"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Perfect For Every Business Type
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Whether you're running a small shop or managing a retail chain,
              Smart POS scales with your business needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {businessTypes.map((business, index) => (
              <motion.div
                key={business.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center hover:border-primary-500 dark:hover:border-primary-500 transition-all cursor-pointer"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 group-hover:from-primary-200 group-hover:to-accent-200 mb-4">
                  <business.icon className="h-7 w-7 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {business.label}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {business.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-8 text-center shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Retail Business?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Join thousands of retailers who trust Smart POS for their multi-store operations.
              No commitment, no credit card required.
            </p>
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Start Your Free 14-Day Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}