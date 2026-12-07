import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import HowToPlay from './components/HowToPlay'
import Button from './components/Button'
import Play from './pages/Play'
import AuthButton from './components/AuthButton'
import { AuthProvider } from './lib/auth'

const SEEN_KEY = 'kwas:seen-howto'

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
    <AuthProvider>
    <MotionConfig reducedMotion="user">
      <Header
        actions={
          <>
            <Button variant="secondary" aria-label="How to play" onClick={() => setHelp(true)} className="!h-9 !w-9 !p-0">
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
        <Play />
      </main>
      <HowToPlay open={help} onClose={closeHelp} />
    </MotionConfig>
    </AuthProvider>
  )
}
