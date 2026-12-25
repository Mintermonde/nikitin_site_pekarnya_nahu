import ProgressDots from '../../components/ProgressDots.jsx'
import ReviewCard from '../../components/ReviewCard.jsx'
import SectionHeading from '../../components/SectionHeading.jsx'
import { CUSTOMER_REVIEWS } from '../../data/content.js'
import './reviews.scss'

export default function ReviewsSection() {
  return (
    <section className='reviews' aria-labelledby='reviews-title'>
      <div className='reviews__inner'>
        <SectionHeading id='reviews-title'>OUR CUSTOMERS</SectionHeading>

        <div className='reviews__grid'>
          {CUSTOMER_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <ProgressDots activeIndex={1} />
      </div>
    </section>
  )
}
