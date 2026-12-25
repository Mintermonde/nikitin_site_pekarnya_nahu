import { NAV_ITEMS } from '../../data/content.js'
import { useDeck } from '../../deck/deckContext.js'
import { media } from '../../shared/media.js'
import './header.scss'

export default function Header() {
  const { goToSlide } = useDeck()

  return (
    <header className='header'>
      <div className='header__bar'>
        <button
          type='button'
          className='header__logo'
          aria-label='Bakery — go to the first slide'
          onClick={() => goToSlide(0)}
        >
          <img src={media.logoBakery} alt='Bakery' />
        </button>

        <nav className='header__nav' aria-label='Main navigation'>
          <ul className='header__menu'>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button
                  type='button'
                  className='header__link'
                  onClick={() => goToSlide(item.target)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className='header__tools'>
          <img src={media.headerActions} alt='Wishlist and shopping bag' />
        </div>
      </div>
    </header>
  )
}
