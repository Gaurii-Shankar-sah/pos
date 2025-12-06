// components/MockupShowcase.tsx
'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Container from './ui/Container'

export default function MockupShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 150, damping: 30 })
  const springY = useSpring(y, { stiffness: 150, damping: 30 })

  const rotateX = useTransform(springY, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-10deg', '10deg'])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section className="py-16 sm:py-24 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Beautiful interfaces, powerful functionality
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            See how Smart POS looks across different devices
          </p>
        </motion.div>
        
        <div
          ref={ref}
          className="mt-16 relative"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 perspective"
          >
            {/* Desktop Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
              style={{ transform: 'translateZ(50px)' }}
            >
              <div className="relative w-[300px] lg:w-[400px]">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg blur-xl opacity-20" />
                <div className="relative bg-gray-900 rounded-lg p-2">
                  <div className="bg-gray-800 rounded-t-lg p-2">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-red-500" />
                      <div className="h-2 w-2 rounded-full bg-yellow-500" />
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                    </div>
                  </div>
                  <div
                    data-image-slot="frame-1"
                    className="h-48 lg:h-64 bg-gray-700 rounded-b-lg flex items-center justify-center"
                  >
                    <span className="text-gray-400">Desktop View (940×560px)</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tablet Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative"
              style={{ transform: 'translateZ(30px)' }}
            >
              <div className="relative w-[200px] lg:w-[250px]">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-500 rounded-xl blur-xl opacity-20" />
                <div className="relative bg-gray-800 rounded-xl p-2">
                  <div className="bg-gray-900 rounded-lg">
                    <div
                      data-image-slot="frame-2"
                      className="h-40 lg:h-48 bg-gray-700 rounded-lg flex items-center justify-center"
                    >
                      <span className="text-gray-400 text-sm">Tablet View (700×420px)</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mobile Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="relative w-[120px] lg:w-[150px]">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-300 to-primary-400 rounded-2xl blur-xl opacity-20" />
                <div className="relative bg-gray-800 rounded-3xl p-2">
                  <div className="bg-gray-900 rounded-2xl">
                    <div className="pt-6 pb-4 px-1">
                      <div
                        data-image-slot="frame-3"
                        className="h-56 lg:h-64 bg-gray-700 rounded-xl flex items-center justify-center"
                      >
                        <span className="text-gray-400 text-xs">Mobile View (360×740px)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
      
      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        @media (prefers-reduced-motion: reduce) {
          .perspective {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  )
}