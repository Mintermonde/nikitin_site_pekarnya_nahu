import SlideDeck from '../deck/SlideDeck.jsx'
import HeroSection from '../features/hero/hero.jsx'
import CollectionSection from '../features/collection/collection.jsx'
import BestSellersSection from '../features/bestsellers/bestsellers.jsx'
import ArticlesSection from '../features/articles/articles.jsx'
import ReviewsSection from '../features/reviews/reviews.jsx'
import SiteFooter from '../features/footer/footer.jsx'

export default function HomePage() {
  return (
    <SlideDeck>
      <HeroSection />
      <CollectionSection />
      <BestSellersSection />
      <ArticlesSection />
      <ReviewsSection />
      <SiteFooter />
    </SlideDeck>
  )
}
