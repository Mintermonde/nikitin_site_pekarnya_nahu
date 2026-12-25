import { FOOTER_CONTENT } from '../../data/content.js'
import { useDeck } from '../../deck/deckContext.js'
import { media } from '../../shared/media.js'
import './footer.scss'

export default function SiteFooter() {
  const { goToSlide } = useDeck()

  return (
    <footer className='site-footer'>
      <hr className='site-footer__rule' />

      <div className='site-footer__inner'>
        <div className='site-footer__brand'>
          <button
            type='button'
            className='site-footer__logo'
            aria-label='Bakery — go to the first slide'
            onClick={() => goToSlide(0)}
          >
            <img src={media.logoBakery} alt='Bakery' />
          </button>

          <p className='site-footer__about'>{FOOTER_CONTENT.about}</p>

          <img
            className='site-footer__socials'
            src={media.socialsGray}
            alt='Facebook, LinkedIn and Instagram'
          />
        </div>

        <div className='site-footer__columns'>
          {FOOTER_CONTENT.columns.map((column) => (
            <div className='site-footer__column' key={column.title}>
              <h3 className='site-footer__heading'>{column.title}</h3>
              <ul className='site-footer__list'>
                {column.items.map((item) => (
                  <li className='site-footer__item' key={item}>
                    {item === 'HOME' ? (
                      <button
                        type='button'
                        className='site-footer__home-link'
                        onClick={() => goToSlide(0)}
                      >
                        {item}
                      </button>
                    ) : (
                      item
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
