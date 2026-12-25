import './articleCard.scss'

export default function ArticleCard({ article }) {
  return (
    <article className='article-card'>
      <div className='article-card__frame'>
        <img
          className='article-card__image'
          src={article.image}
          alt={article.titleLines.join(' ')}
        />

        <div
          className='article-card__date'
          aria-label={`Published ${article.day} ${article.month}`}
        >
          <span>{article.day}</span>
          <span>{article.month}</span>
        </div>

        <h3 className='article-card__title'>
          {article.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h3>
      </div>
    </article>
  )
}
