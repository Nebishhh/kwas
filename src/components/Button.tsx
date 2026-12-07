import { motion } from 'motion/react'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

export default function Button({
  variant = 'primary',
  className = '',
  ...props
}: { variant?: Variant } & ComponentProps<typeof motion.button>) {
  const styles =
    variant === 'primary'
      ? 'bg-accent text-accent-ink'
      : 'bg-surface-2 text-ink'
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      className={`inline-flex h-11 transition-[filter] hover:brightness-95 disabled:hover:brightness-100 items-center justify-center rounded-full px-5 text-[0.9375rem] font-semibold ${styles} ${className}`}
      {...props}
    />
  )
}
