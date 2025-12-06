// components/AboutUs.tsx
'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award } from 'lucide-react'
import Container from './ui/Container'

export default function AboutUs() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              About Smart POS
            </h2>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
              We started with a simple mission: to make retail management software that
              actually works for multi-store businesses. After years of frustration with
              clunky, disconnected systems, we built Smart POS from the ground up.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-start">
                <Target className="h-6 w-6 text-primary-600 dark:text-primary-400 mt-1" />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Empower retailers to scale effortlessly with intelligent, integrated
                    point-of-sale systems.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Award className="h-6 w-6 text-primary-600 dark:text-primary-400 mt-1" />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Our Values
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Simplicity, reliability, and exceptional support for every customer.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-lg">
                  <div
                    data-image-slot="about-team-1"
                    className="h-48 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-800 dark:to-primary-900"
                  />
                </div>
                <div className="overflow-hidden rounded-lg">
                  <div
                    data-image-slot="about-team-2"
                    className="h-32 bg-gradient-to-br from-primary-200 to-primary-300 dark:from-primary-700 dark:to-primary-800"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-lg">
                  <div
                    data-image-slot="about-team-3"
                    className="h-32 bg-gradient-to-br from-primary-300 to-primary-400 dark:from-primary-600 dark:to-primary-700"
                  />
                </div>
                <div className="rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
                  <Users className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      50+
                    </span>
                    <br />
                    Team members dedicated to your success
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}