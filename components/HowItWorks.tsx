// components/HowItWorks.tsx
'use client'

import { motion } from 'framer-motion'
import { UploadCloud, Settings, BarChart, CheckCircle, Users, Rocket } from 'lucide-react'
import Container from './ui/Container'

const steps = [
  {
    id: 1,
    title: 'Sign Up Free',
    description: 'Create your account in 2 minutes. No credit card required.',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Connect Stores',
    description: 'Add your retail locations and configure settings.',
    icon: UploadCloud,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'Customize',
    description: 'Set up products, staff, and payment methods.',
    icon: Settings,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'Go Live',
    description: 'Start selling and managing your multi-store operations.',
    icon: Rocket,
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 5,
    title: 'Scale & Analyze',
    description: 'Monitor performance and optimize with insights.',
    icon: BarChart,
    color: 'from-indigo-500 to-blue-500',
  },
]

const benefits = [
  'No setup fees',
  '14-day free trial',
  'Unlimited support',
  'Cancel anytime',
  'Data migration included',
  'Training sessions',
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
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
              SIMPLE PROCESS
            </span>
          </motion.div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get started in minutes
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our streamlined onboarding process gets you up and running quickly
          </p>
        </div>

        {/* Steps timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-1/2 transform -translate-x-1/2 w-4/5 h-0.5 bg-gradient-to-r from-primary-500/20 via-accent-500/20 to-primary-500/20" />

          {/* Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Step number */}
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} blur-xl opacity-30`} />
                    <div className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        {step.id}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-gray-800/30 dark:to-gray-900/30 rounded-3xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Everything you need to succeed
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We provide comprehensive support to ensure your success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center space-x-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4"
              >
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}