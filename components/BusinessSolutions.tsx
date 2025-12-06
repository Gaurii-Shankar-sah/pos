// components/BusinessSolutions.tsx
'use client'

import { motion } from 'framer-motion'
import { Store, Building, Coffee, ShoppingBag, Users, Truck } from 'lucide-react'
import Container from './ui/Container'

const solutions = [
  {
    icon: Store,
    title: 'Small Business',
    description: 'Perfect for local shops and boutiques',
    features: ['Basic inventory', 'Single location', 'Email support'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: ShoppingBag,
    title: 'Retail Store',
    description: 'Ideal for fashion and specialty retail',
    features: ['Multi-location sync', 'Advanced reporting', 'Mobile POS'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Building,
    title: 'Supermarket',
    description: 'Built for grocery and supermarket chains',
    features: ['Bulk inventory', 'Supplier management', 'Scale integration'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Coffee,
    title: 'Café & Restaurant',
    description: 'Optimized for food service businesses',
    features: ['Table management', 'Kitchen display', 'Menu engineering'],
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Users,
    title: 'Multi-store Chain',
    description: 'Enterprise solution for retail chains',
    features: ['Unlimited locations', 'Custom reporting', 'Dedicated support'],
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Truck,
    title: 'Wholesale',
    description: 'Designed for B2B wholesale operations',
    features: ['Order management', 'Bulk pricing', 'Customer portals'],
    color: 'from-indigo-500 to-blue-500',
  },
]

export default function BusinessSolutions() {
  return (
    <section id="solutions" className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <Container>
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500/10 to-accent-500/10 px-4 py-2 mb-4"
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              INDUSTRY SOLUTIONS
            </span>
          </motion.div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tailored for your business type
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Whether you're a small shop or a growing chain, we have the perfect solution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative h-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group-hover:border-primary-500/50">
                {/* Icon */}
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${solution.color}`}>
                    <solution.icon className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {solution.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {solution.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8">
                  <button className="text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">
                    Learn more →
                  </button>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Not sure which solution is right for you?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Our experts will help you choose the perfect plan for your business needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors">
                Talk to Sales
              </button>
              <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors">
                View All Features
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}