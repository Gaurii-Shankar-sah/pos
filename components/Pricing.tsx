// components/Pricing.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'
import Container from './ui/Container'
import Button from './ui/Button'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small retailers',
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      'Up to 2 stores',
      'Basic inventory management',
      'Email support',
      'Standard reports',
      'Single location sync',
    ],
    excluded: ['Custom integrations', 'Advanced analytics', 'Priority support'],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Growth',
    description: 'For expanding retail businesses',
    monthlyPrice: 99,
    yearlyPrice: 79,
    features: [
      'Up to 10 stores',
      'Advanced inventory',
      'Phone & email support',
      'Advanced reports',
      'Multi-location sync',
      'Custom receipts',
      'Basic API access',
    ],
    excluded: ['White-label solution', 'Dedicated account manager'],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large retail chains',
    monthlyPrice: 299,
    yearlyPrice: 249,
    features: [
      'Unlimited stores',
      'Enterprise inventory',
      '24/7 priority support',
      'Custom reports',
      'Real-time sync',
      'Full API access',
      'White-label option',
      'Dedicated account manager',
      'Custom integrations',
      'Training & onboarding',
    ],
    excluded: [],
    cta: 'Contact Sales',
    popular: false,
  },
]

const featureComparison = [
  { name: 'Number of stores', starter: '2', growth: '10', enterprise: 'Unlimited' },
  { name: 'Inventory management', starter: 'Basic', growth: 'Advanced', enterprise: 'Enterprise' },
  { name: 'Support', starter: 'Email', growth: 'Phone & Email', enterprise: '24/7 Priority' },
  { name: 'API access', starter: 'No', growth: 'Basic', enterprise: 'Full' },
  { name: 'Custom receipts', starter: 'No', growth: 'Yes', enterprise: 'Yes' },
  { name: 'Multi-store sync', starter: 'Single', growth: 'Multi', enterprise: 'Real-time' },
]

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="pricing" className="py-16 sm:py-24 lg:py-32 bg-gray-50 dark:bg-gray-800/50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            No hidden fees • 14-day free trial • Cancel anytime
          </p>
          
          {/* Toggle */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              type="button"
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 dark:bg-gray-600"
              onClick={() => setIsYearly(!isYearly)}
              aria-pressed={isYearly}
            >
              <span className="sr-only">Switch to yearly billing</span>
              <motion.span
                layout
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500'}`}>
              Yearly <span className="text-xs text-green-600">(Save 20%)</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <AnimatePresence mode="wait">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'border-2 border-primary-500 bg-white shadow-xl dark:bg-gray-800'
                    : 'border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-primary-500 px-4 py-1 text-sm font-semibold text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                  <div className="mt-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="ml-1 text-sm font-semibold text-gray-500 dark:text-gray-400">
                        /month
                      </span>
                    </div>
                    {isYearly && (
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        billed annually
                      </p>
                    )}
                  </div>
                </div>
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
                      <span className="ml-3 text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                  {plan.excluded.map((feature) => (
                    <li key={feature} className="flex items-start text-gray-400">
                      <X className="h-5 w-5 flex-shrink-0" />
                      <span className="ml-3 line-through">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    href={plan.name === 'Enterprise' ? '#contact' : '#contact'}
                    variant={plan.popular ? 'primary' : 'secondary'}
                    fullWidth
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-center text-2xl font-bold text-gray-900 dark:text-white">
            Plan comparison
          </h3>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="py-4 text-left font-semibold text-gray-900 dark:text-white">
                    Feature
                  </th>
                  <th className="py-4 text-center font-semibold text-gray-900 dark:text-white">
                    Starter
                  </th>
                  <th className="py-4 text-center font-semibold text-gray-900 dark:text-white">
                    Growth
                  </th>
                  <th className="py-4 text-center font-semibold text-gray-900 dark:text-white">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="py-4 text-gray-700 dark:text-gray-300">{row.name}</td>
                    <td className="py-4 text-center">{row.starter}</td>
                    <td className="py-4 text-center">{row.growth}</td>
                    <td className="py-4 text-center">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            * Additional stores can be added for $20/month per store
          </p>
        </motion.div>
      </Container>
    </section>
  )
}