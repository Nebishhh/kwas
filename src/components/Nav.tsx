import { motion } from 'motion/react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Play' },
  { to: '/highscores', label: 'Highscores' },
]

export default function Nav() {
  return (
    <nav aria-label="Main" className="grid grid-cols-2 rounded-full bg-surface-2 p-1">
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} end className="relative rounded-full text-center">
          {({ isActive }) => (
            <motion.span
              whileTap={{ scale: 0.97 }}
              className={`relative z-10 block py-1.5 text-sm font-semibold ${isActive ? 'text-ink' : 'text-ink-2'}`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                  className="absolute inset-0 -z-10 rounded-full bg-surface shadow-card"
                />
              )}
              {it.label}
            </motion.span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
