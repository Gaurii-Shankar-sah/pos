// components/FeaturesGrid.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Store,
  RefreshCw,
  WifiOff,
  Users,
  BarChart3,
  CreditCard,
  Smartphone,
  Receipt,
  Zap,
  Shield,
  Globe,
  Cloud,
  Sparkles,
} from 'lucide-react'
import Container from './ui/Container'
import FeatureCard from './FeatureCard'

const features = [
  {
    title: 'Multi-store Dashboard',
    description: 'Centralized control panel for all locations',
    icon: Store,
    details: 'Real-time overview of all stores, unified reporting, and centralized management.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Real-time Inventory Sync',
    description: 'Automatic updates across all stores',
    icon: RefreshCw,
    details: 'Seamless inventory synchronization across warehouses and retail locations.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Offline Mode',
    description: 'Never stop selling',
    icon: WifiOff,
    details: 'Process sales offline with automatic sync when connection is restored.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Role-based Access',
    description: 'Smart permission control',
    icon: Users,
    details: 'Custom roles and permissions for managers, cashiers, and accountants.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Advanced Analytics',
    description: 'Data-driven insights',
    icon: BarChart3,
    details: 'Comprehensive reports and analytics to optimize your retail operations.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Payment Integrations',
    description: 'All major providers',
    icon: CreditCard,
    details: 'Stripe, Square, PayPal, and custom payment gateway integrations.',
    color: 'from-teal-500 to-green-500',
  },
  {
    title: 'Mobile POS',
    description: 'Sell anywhere',
    icon: Smartphone,
    details: 'Turn tablets into mobile POS terminals for flexibility and convenience.',
    color: 'from-red-500 to-pink-500',
  },
  {
    title: 'Custom Receipts',
    description: 'Branded experience',
    icon: Receipt,
    details: 'Fully customizable receipts with your branding and promotional messages.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'API & Webhooks',
    description: 'Endless integrations',
    icon: Zap,
    details: 'Robust API and webhooks for custom integrations and workflow automation.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-level protection',
    icon: Shield,
    details: 'SOC 2 compliant, end-to-end encryption, and regular security audits.',
    color: 'from-gray-500 to-gray-700',
  },
  {
    title: 'Global Support',
    description: '24/7 assistance',
    icon: Globe,
    details: 'Round-the-clock customer support with dedicated account managers.',
    color: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Cloud Powered',
    description: 'Scale effortlessly',
    icon: Cloud,
    details: 'Built on scalable cloud infrastructure that grows with your business.',
    color: 'from-sky-500 to-cyan-500',
  },
]

export default function FeaturesGrid() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(0)

  return (
    <section id="features" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50/50 to-white/50 dark:from-gray-900/50 dark:to-gray-800/50" />
      
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500/10 to-accent-500/10 px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-primary-500 mr-2" />
            <span className="text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              POWERFUL FEATURES
            </span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need to scale
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Designed specifically for multi-store retail operations with cutting-edge technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                index={index}
                isSelected={selectedFeature === index}
                onSelect={() => setSelectedFeature(selectedFeature === index ? null : index)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Feature comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl p-8"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                99.9%
              </div>
              <div className="text-gray-600 dark:text-gray-400">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                <span className="text-2xl">$</span>0.015
              </div>
              <div className="text-gray-600 dark:text-gray-400">Per transaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                24/7
              </div>
              <div className="text-gray-600 dark:text-gray-400">Customer support</div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}