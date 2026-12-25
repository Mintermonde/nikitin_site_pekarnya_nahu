import HeartIcon from './HeartIcon.jsx'
import './productCard.scss'

export default function ProductCard({ product, isFavorite, onToggleFavorite }) {
  return (
    <article className='product-card'>
      <div className='product-card__media'>
        <img src={product.image} alt={product.title} />
        <button
          type='button'
          className={
            isFavorite
              ? 'product-card__favorite product-card__favorite--active'
              : 'product-card__favorite'
          }
          aria-label={
            isFavorite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>

      <h3 className='product-card__title'>{product.title}</h3>
      <p className='product-card__description'>{product.description}</p>

      <div className='product-card__footer'>
        <span className='product-card__price'>{product.price}</span>
        <button type='button' className='product-card__cart'>
          Add to Cart
        </button>
      </div>
    </article>
  )
}
