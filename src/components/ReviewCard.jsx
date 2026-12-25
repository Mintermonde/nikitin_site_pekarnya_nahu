import './reviewCard.scss'

export default function ReviewCard({ review }) {
  return (
    <article className='review-card'>
      <header className='review-card__author'>
        <img
          className='review-card__avatar'
          src={review.avatar}
          alt=''
          width='72'
          height='72'
        />
        <div>
          <h3 className='review-card__name'>{review.name}</h3>
          <p className='review-card__city'>{review.city}</p>
        </div>
      </header>

      <p className='review-card__text'>{review.text}</p>
    </article>
  )
}
