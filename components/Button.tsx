import Link from 'next/link'
import { motion } from 'framer-motion'

interface ButtonProps {
  href?: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  onClick?: () => void
  className?: string
}

const Button = ({ href, children, variant = 'primary', onClick, className = '' }: ButtonProps) => {
  const baseClasses = 'px-8 py-4 font-semibold rounded-sm transition-all duration-300 inline-block text-center'
  
  const variantClasses = {
    primary: 'bg-accent text-white hover:bg-accent-hover shadow-lg hover:shadow-xl',
    secondary: 'bg-primary text-white hover:bg-primary-dark',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={classes}
    >
      {children}
    </motion.button>
  )
}

export default Button
