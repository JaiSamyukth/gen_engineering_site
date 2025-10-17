'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface ProgressBarProps {
  skill: string
  percentage: number
  delay?: number
}

const ProgressBar = ({ skill, percentage, delay = 0 }: ProgressBarProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-8">
      <div className="flex justify-between mb-2">
        <span className="text-lg font-semibold">{skill}</span>
        <span className="text-accent font-semibold">{percentage}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay, ease: 'easeOut' }}
          className="h-full bg-accent rounded-full"
        />
      </div>
    </div>
  )
}

export default ProgressBar
