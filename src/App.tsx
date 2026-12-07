import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import HowToPlay from './components/HowToPlay'
import Button from './components/Button'
import Play from './pages/Play'
import Highscores from './pages/Highscores'
import Nav from './components/Nav'
import AuthButton from './components/AuthButton'
import { AuthProvider } from './lib/auth'
import { GameProvider } from './hooks/GameContext'

const SEEN_KEY = 'kwas:seen-howto'

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Play />} />
          <Route path="/highscores" element={<Highscores />} />
          <Route path="*" element={<Play />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [help, setHelp] = useState(false)
  useEffect(() => {
    try {
      if (!localStorage.getItem(SEEN_KEY)) setHelp(true)
    } catch { /* storage unavailable */ }
  }, [])
  const closeHelp = useCallback(() => {
    setHelp(false)
    try { localStorage.setItem(SEEN_KEY, '1') } catch { /* ignore */ }
  }, [])

  return (
    <BrowserRouter>
    <AuthProvider>
    <GameProvider>
    <MotionConfig reducedMotion="user">
      <Header
        nav={<Nav />}
        actions={
          <>
            <Button variant="secondary" aria-label="How to play" onClick={() => setHelp(true)} className="!h-10 !w-10 !p-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.6" />
                <path d="M7 7.2a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="9" cy="13" r="0.9" fill="currentColor" />
              </svg>
            </Button>
            <AuthButton />
          </>
        }
      />
      <main className="mx-auto w-full max-w-[640px] px-4 pt-6">
        <Pages />
      </main>
      <HowToPlay open={help} onClose={closeHelp} />
    </MotionConfig>
    </GameProvider>
    </AuthProvider>
    </BrowserRouter>
  )
}
