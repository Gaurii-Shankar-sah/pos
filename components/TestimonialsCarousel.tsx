// components/TestimonialsCarousel.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Container from './ui/Container'

const testimonials = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Retail Chain Owner',
    company: 'FashionHub',
    quote:
      'Smart POS transformed how we manage our 12 stores. Inventory sync alone saved us 20 hours per week.',
    avatar: 'avatar-john',
  },
  {
    id: 2,
    name: 'Sarah Smith',
    role: 'Operations Manager',
    company: 'HomeGoods Retail',
    quote:
      'The real-time reporting and multi-store management features are game-changers for our growing business.',
    avatar: 'avatar-sarah',
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'CEO',
    company: 'TechGadgets Inc.',
    quote:
      'We switched from three different systems to Smart POS. Everything in one place finally!',
    avatar: 'avatar-mike',
  },
  {
    id: 4,
    name: 'Lisa Wong',
    role: 'Director of Retail',
    company: 'BeautyEssentials',
    quote:
      'The offline mode saved us during internet outages. Customer support is exceptionally responsive.',
    avatar: 'avatar-lisa',
  },
]

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, currentIndex])

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-gray-50 dark:bg-gray-800/50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Trusted by retail leaders
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            See what our customers have to say
          </p>
        </motion.div>

        <div className="mt-16 relative">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-800 dark:to-primary-900">
                      <div
                        data-image-slot={testimonials[currentIndex].avatar}
                        className="h-full w-full rounded-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {testimonials[currentIndex].name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {testimonials[currentIndex].role}
                      </p>
                      <p className="text-sm text-primary-600 dark:text-primary-400">
                        {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    aria-label={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
                  >
                    {isAutoPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="h-6 w-6" />
                    )}
                  </button>
                </div>
                <blockquote className="mt-6">
                  <p className="text-xl italic text-gray-700 dark:text-gray-300">
                    "{testimonials[currentIndex].quote}"
                  </p>
                </blockquote>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center space-x-4">
              <button
                onClick={prevSlide}
                className="rounded-full bg-white p-2 shadow-md hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 w-2 rounded-full ${
                      index === currentIndex
                        ? 'bg-primary-600 dark:bg-primary-400'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="rounded-full bg-white p-2 shadow-md hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}