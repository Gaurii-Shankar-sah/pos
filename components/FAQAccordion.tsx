// components/FAQAccordion.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Container from './ui/Container'

const faqs = [
  {
    question: 'How does the free trial work?',
    answer:
      'You get full access to all features for 14 days, no credit card required. After the trial, you can choose a plan that fits your needs.',
  },
  {
    question: 'Can I use Smart POS offline?',
    answer:
      'Yes, our offline mode allows you to continue processing sales and syncs data when you are back online. All transactions are stored locally and uploaded automatically.',
  },
  {
    question: 'How many stores can I manage?',
    answer:
      'Our Starter plan supports up to 2 stores, Growth plan supports up to 10 stores, and Enterprise offers unlimited stores with custom pricing.',
  },
  {
    question: 'Is there a long-term contract?',
    answer:
      'No, all our plans are month-to-month with no long-term commitments. You can cancel anytime.',
  },
  {
    question: 'Do you offer training and onboarding?',
    answer:
      'Yes, we provide comprehensive onboarding materials, video tutorials, and live training sessions. Enterprise plans include dedicated onboarding support.',
  },
  {
    question: 'What payment methods do you support?',
    answer:
      'We integrate with all major payment providers including Stripe, Square, PayPal, and custom gateways. We also support cash, card, and mobile payments.',
  },
  {
    question: 'How is my data secured?',
    answer:
      'Your data is encrypted both in transit and at rest. We use enterprise-grade security practices and are SOC 2 compliant.',
  },
  {
    question: 'Can I customize receipts and invoices?',
    answer:
      'Yes, you can fully customize receipts with your logo, branding, and messaging. Templates are easy to edit without technical knowledge.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 sm:py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Everything you need to know about Smart POS
          </p>
        </motion.div>

        <div className="mt-16 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="border-b border-gray-200 dark:border-gray-700"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between py-6 text-left"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-6 flex-shrink-0"
                >
                  <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-600 dark:text-gray-400">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}