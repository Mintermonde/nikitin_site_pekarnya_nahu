import './progressDots.scss'

export default function ProgressDots({ activeIndex = 0, count = 3 }) {
  return (
    <div className='progress-dots' aria-hidden='true'>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={
            index === activeIndex
              ? 'progress-dots__item progress-dots__item--active'
              : 'progress-dots__item'
          }
        />
      ))}
    </div>
  )
}
