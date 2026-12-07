import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import HowToPlay from './components/HowToPlay'
import Button from './components/Button'
import Play from './pages/Play'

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
    <MotionConfig reducedMotion="user">
      <Header
        actions={
          <Button variant="secondary" aria-label="How to play" onClick={() => setHelp(true)} className="!h-9 !px-3.5 text-sm">
            How to play
          </Button>
        }
      />
      <main className="mx-auto w-full max-w-[640px] px-4 pt-6">
        <Play />
      </main>
      <HowToPlay open={help} onClose={closeHelp} />
    </MotionConfig>
  )
}
