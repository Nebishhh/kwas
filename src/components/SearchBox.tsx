import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { Player } from '../game'
import { normalize, searchPlayers } from '../game'
import { shortClub, shortPosition } from '../lib/clubs'

interface Props {
  players: Player[]
  guessedIds: Set<number>
  disabled: boolean
  onGuess: (p: Player) => boolean
}

export default function SearchBox({ players, guessedIds, disabled, onGuess }: Props) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [error, setError] = useState('')
  const controls = useAnimationControls()
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()

  const results = useMemo(
    () => searchPlayers(players, query, guessedIds),
    [players, query, guessedIds],
  )
  const showList = open && results.length > 0

  // Bring the keyboard-highlighted option into view, and refocus after "Play again".
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, showList, listId])
  const wasDisabled = useRef(disabled)
  useEffect(() => {
    if (wasDisabled.current && !disabled) inputRef.current?.focus({ preventScroll: true })
    wasDisabled.current = disabled
  }, [disabled])

  const shake = (message: string) => {
    setError(message)
    controls.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.35 } })
  }

  const choose = (p: Player) => {
    if (onGuess(p)) {
      setQuery('')
      setError('')
      setOpen(false)
      setActive(0)
    } else shake('Already guessed.')
  }

  const submit = () => {
    if (showList && results[active]) return choose(results[active])
    const q = normalize(query)
    const dupe = players.find((p) => guessedIds.has(p.id) && normalize(p.name) === q)
    shake(dupe ? 'Already guessed.' : q ? 'Pick a player from the list.' : 'Type a player name.')
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((a) => (results.length ? (a + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    } else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="relative">
      <motion.div animate={controls}>
        <label htmlFor={`${listId}-in`} className="sr-only">Search for a player</label>
        <input
          id={`${listId}-in`}
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={showList ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${listId}-err` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          disabled={disabled}
          value={query}
          placeholder="Search for a player…"
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setActive(0)
            setError('')
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className="h-14 w-full rounded-2xl border border-line bg-surface px-4 text-base text-ink shadow-card outline-none placeholder:text-ink-2 focus:border-accent focus:ring-2 focus:ring-accent/30 disabled:opacity-50"
        />
      </motion.div>
      <p id={`${listId}-err`} role="status" className="mt-2 min-h-5 px-1 text-sm text-ink-2">
        {error}
      </p>
      <AnimatePresence>
        {showList && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 520, damping: 36 }}
            style={{ transformOrigin: 'top' }}
            className="glass absolute inset-x-0 top-[3.75rem] z-20 max-h-72 overflow-auto rounded-2xl border border-line p-1.5 shadow-card"
          >
            {results.map((p, i) => (
              <li
                key={p.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  choose(p)
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 ${
                  i === active ? 'bg-accent text-accent-ink' : ''
                }`}
              >
                <span className="truncate font-medium">{p.name}</span>
                <span className={`shrink-0 text-xs ${i === active ? 'text-accent-ink/85' : 'text-ink-2'}`}>
                  {shortClub(p.club)} · {shortPosition(p.sub_position)}
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
