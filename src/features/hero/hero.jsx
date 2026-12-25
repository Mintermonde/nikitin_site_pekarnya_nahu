import { HERO_CONTENT } from '../../data/content.js'
import { useDeck } from '../../deck/deckContext.js'
import Header from '../../layout/header/header.jsx'
import { media } from '../../shared/media.js'
import './hero.scss'

export default function HeroSection() {
  const { goToSlide } = useDeck()

  return (
    <section className='hero' aria-labelledby='hero-title'>
      <Header />

      <div className='hero__inner'>
        <div className='hero__copy'>
          <h1 className='hero__title' id='hero-title'>
            {HERO_CONTENT.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <p className='hero__text'>
            {HERO_CONTENT.textLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>

          <button
            type='button'
            className='hero__cta'
            onClick={() => goToSlide(HERO_CONTENT.primaryAction.target)}
          >
            {HERO_CONTENT.primaryAction.label}
          </button>

          <div className='hero__socials'>
            <img src={media.socialsPurple} alt='Facebook, LinkedIn and Instagram' />
          </div>
        </div>

        <div className='hero__art'>
          <img src={media.heroDonuts} alt='Assorted glazed donuts' />
        </div>
      </div>

      <button
        type='button'
        className='hero__scroll'
        aria-label='Go to the next slide'
        onClick={() => goToSlide(1)}
      >
        <span />
        <span />
        <span />
      </button>
    </section>
  )
}
