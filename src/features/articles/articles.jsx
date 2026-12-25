import ArticleCard from '../../components/ArticleCard.jsx'
import ProgressDots from '../../components/ProgressDots.jsx'
import SectionHeading from '../../components/SectionHeading.jsx'
import { ARTICLE_CARDS } from '../../data/content.js'
import './articles.scss'

export default function ArticlesSection() {
  return (
    <section className='articles' aria-labelledby='articles-title'>
      <div className='articles__inner'>
        <SectionHeading id='articles-title'>OUR NEW ARTICLES</SectionHeading>

        <div className='articles__grid'>
          {ARTICLE_CARDS.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        <ProgressDots activeIndex={1} />
      </div>
    </section>
  )
}
