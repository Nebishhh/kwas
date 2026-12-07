import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/** Counts from 0 to `value` once on mount. Shows the final value under reduced motion. */
export default function CountUp({
  value, decimals = 0, suffix = '',
}: { value: number; decimals?: number; suffix?: string }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (reduce) {
      setShown(value)
      return
    }
    const controls = animate(0, value, {
      type: 'spring', bounce: 0, duration: 0.9,
      onUpdate: setShown,
    })
    return () => controls.stop()
  }, [value, reduce])

  return <span className="tabular">{shown.toFixed(decimals)}{suffix}</span>
}
