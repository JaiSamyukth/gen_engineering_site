'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

interface CounterProps {
  from: number
  to: number
  duration?: number
}

const Counter = ({ from, to, duration = 2 }: CounterProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration })
      return controls.stop
    }
  }, [isInView, count, to, duration])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

export default Counter
