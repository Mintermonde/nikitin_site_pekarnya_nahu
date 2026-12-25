import { useState } from 'react'
import ProductCard from '../../components/ProductCard.jsx'
import ProgressDots from '../../components/ProgressDots.jsx'
import SectionHeading from '../../components/SectionHeading.jsx'
import { PRODUCT_CARDS } from '../../data/content.js'
import './bestsellers.scss'

export default function BestSellersSection() {
  const [favoriteIds, setFavoriteIds] = useState([])

  const toggleFavorite = (id) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((itemId) => itemId !== id)
        : [...currentIds, id],
    )
  }

  return (
    <section className='bestsellers' aria-labelledby='bestsellers-title'>
      <div className='bestsellers__inner'>
        <SectionHeading id='bestsellers-title'>OUR BEST SELLERS</SectionHeading>

        <div className='bestsellers__toolbar'>
          <span className='bestsellers__see-all'>See All</span>
        </div>

        <div className='bestsellers__grid'>
          {PRODUCT_CARDS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>

        <ProgressDots activeIndex={0} />
      </div>
    </section>
  )
}
