import { useAuth } from '../lib/auth'
import Button from './Button'

export default function AuthButton() {
  const { enabled, loading, user, username, signIn, signOut } = useAuth()
  const small = '!h-9 !px-3.5 text-sm'

  if (!enabled) {
    return (
      <Button variant="secondary" disabled className="!h-9 !px-3 !text-xs opacity-60"
        title="Login is unavailable: Supabase is not configured.">
        Login unavailable
      </Button>
    )
  }
  if (loading) return <span className="h-9 w-20" aria-hidden="true" />
  if (user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden max-w-28 truncate text-sm text-ink-2 sm:inline">{username}</span>
        <Button variant="secondary" onClick={signOut} className={small}>Sign out</Button>
      </div>
    )
  }
  return (
    <Button onClick={signIn} className={small}>Sign in</Button>
  )
}
