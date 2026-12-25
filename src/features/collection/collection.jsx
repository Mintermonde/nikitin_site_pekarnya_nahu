import { COLLECTION_CONTENT } from '../../data/content.js'
import { media } from '../../shared/media.js'
import './collection.scss'

export default function CollectionSection() {
  return (
    <section className='collection' aria-labelledby='collection-title'>
      <div className='collection__inner'>
        <div className='collection__intro'>
          <p className='collection__eyebrow'>{COLLECTION_CONTENT.eyebrow}</p>
          <h2 className='collection__title' id='collection-title'>
            {COLLECTION_CONTENT.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>

        <div className='collection__showcase'>
          <img
            className='collection__image'
            src={media.collectionShowcase}
            alt='Three signature desserts on a dotted timeline'
          />
          <ul className='collection__captions'>
            {COLLECTION_CONTENT.captions.map((caption, index) => (
              <li key={index}>{caption}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
