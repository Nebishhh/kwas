export default function Arrow({ dir, size = 14 }: { dir: 'up' | 'down'; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true"
      className={dir === 'down' ? 'rotate-180' : ''}>
      <path d="M7 12V2M7 2L3 6M7 2l4 4" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
