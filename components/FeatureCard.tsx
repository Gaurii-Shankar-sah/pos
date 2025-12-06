// components/FeatureCard.tsx
'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { useState } from 'react'

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  details: string
  index: number
  isSelected: boolean
  onSelect: () => void
  color: string
}

export default function FeatureCard({
  title,
  description,
  icon: Icon,
  details,
  index,
  isSelected,
  onSelect,
  color,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      onClick={onSelect}
      className={`relative group cursor-pointer rounded-2xl transition-all duration-300 ${
        isSelected
          ? `bg-gradient-to-br ${color} shadow-2xl`
          : 'bg-white dark:bg-gray-800 hover:shadow-xl shadow-lg'
      }`}
    >
      <div className={`relative p-6 rounded-2xl ${
        isSelected ? 'text-white' : 'bg-white dark:bg-gray-800'
      }`}>
        {/* Icon */}
        <div className={`flex items-start justify-between mb-4 ${
          isSelected ? 'text-white' : ''
        }`}>
          <div className={`p-3 rounded-xl ${
            isSelected
              ? 'bg-white/20 backdrop-blur-sm'
              : `bg-gradient-to-br ${color}`
          }`}>
            <Icon className={`h-6 w-6 ${
              isSelected ? 'text-white' : 'text-white'
            }`} />
          </div>
          
          <div className={`text-xs font-medium px-3 py-1 rounded-full ${
            isSelected
              ? 'bg-white/20 backdrop-blur-sm'
              : 'bg-gray-100 dark:bg-gray-700'
          }`}>
            {isSelected ? 'Expanded' : 'Learn more'}
          </div>
        </div>

        {/* Content */}
        <h3 className={`text-lg font-semibold mb-2 ${
          isSelected ? 'text-white' : 'text-gray-900 dark:text-white'
        }`}>
          {title}
        </h3>
        <p className={`mb-4 ${
          isSelected ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'
        }`}>
          {description}
        </p>

        {/* Expandable details */}
        <motion.div
          initial={false}
          animate={{ 
            height: isSelected ? 'auto' : 0,
            opacity: isSelected ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className={`pt-4 border-t ${
            isSelected ? 'border-white/20' : 'border-gray-200 dark:border-gray-700'
          }`}>
            <p className={isSelected ? 'text-white/90' : 'text-gray-700 dark:text-gray-300'}>
              {details}
            </p>
            {!isSelected && (
              <div className="mt-4 text-sm font-medium text-primary-600 dark:text-primary-400">
                Click to expand details
              </div>
            )}
          </div>
        </motion.div>

        {/* Hover effect */}
        {!isSelected && (
          <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-500/30 transition-colors pointer-events-none" />
        )}
      </div>
    </motion.div>
  )
}