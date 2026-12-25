export default function HeartIcon({ filled = false }) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
      <path
        d='M12 20.4c-.3 0-.6-.1-.8-.3C8.7 18.1 3 13.8 3 8.9 3 6.2 5.1 4 7.8 4c1.7 0 3.2.9 4.2 2.3C13 4.9 14.5 4 16.2 4 18.9 4 21 6.2 21 8.9c0 4.9-5.7 9.2-8.2 11.2-.2.2-.5.3-.8.3Z'
        fill={filled ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
    </svg>
  )
}
