import {
  Children,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { DeckContext } from './deckContext.js'
import './slideDeck.scss'

const TRANSITION_MS = 780
const INPUT_LOCK_MS = TRANSITION_MS + 40
const WHEEL_STEP_DELTA = 24
const SWIPE_STEP_PX = 55

export default function SlideDeck({ children }) {
  const slides = useMemo(() => Children.toArray(children), [children])
  const slideCount = slides.length
  const faceAngle = slideCount > 0 ? 360 / slideCount : 0

  const [activeIndex, setActiveIndex] = useState(0)
  const [prismRadius, setPrismRadius] = useState(0)

  const deckRef = useRef(null)
  const activeRef = useRef(0)
  const inputLockedRef = useRef(false)
  const lockTimerRef = useRef(null)
  const touchStartYRef = useRef(null)

  const goToSlide = useCallback(
    (nextIndex) => {
      const targetIndex = Math.max(0, Math.min(slideCount - 1, nextIndex))
      if (inputLockedRef.current || targetIndex === activeRef.current) return

      inputLockedRef.current = true
      activeRef.current = targetIndex
      setActiveIndex(targetIndex)

      window.clearTimeout(lockTimerRef.current)
      lockTimerRef.current = window.setTimeout(() => {
        inputLockedRef.current = false
      }, INPUT_LOCK_MS)
    },
    [slideCount],
  )

  const stepSlide = useCallback(
    (direction) => {
      goToSlide(activeRef.current + direction)
    },
    [goToSlide],
  )

  useLayoutEffect(() => {
    const deck = deckRef.current
    if (!deck) return undefined

    const recalculateRadius = () => {
      const height = deck.clientHeight
      if (!height || slideCount < 2) {
        setPrismRadius(0)
        return
      }
      const apothem = height / 2 / Math.tan(Math.PI / slideCount)
      setPrismRadius(apothem)
    }

    recalculateRadius()
    const resizeObserver = new ResizeObserver(recalculateRadius)
    resizeObserver.observe(deck)

    return () => resizeObserver.disconnect()
  }, [slideCount])

  useEffect(() => {
    const deck = deckRef.current
    if (!deck) return undefined

    let wheelDistance = 0
    let wheelResetTimer = null

    const handleWheel = (event) => {
      event.preventDefault()
      if (inputLockedRef.current) return

      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY
      wheelDistance += delta

      window.clearTimeout(wheelResetTimer)
      wheelResetTimer = window.setTimeout(() => {
        wheelDistance = 0
      }, 160)

      if (Math.abs(wheelDistance) >= WHEEL_STEP_DELTA) {
        const direction = wheelDistance > 0 ? 1 : -1
        wheelDistance = 0
        stepSlide(direction)
      }
    }

    deck.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      deck.removeEventListener('wheel', handleWheel)
      window.clearTimeout(wheelResetTimer)
    }
  }, [stepSlide])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return

      const keyDirections = {
        ArrowDown: 1,
        PageDown: 1,
        ArrowUp: -1,
        PageUp: -1,
      }
      const direction = keyDirections[event.key]

      if (direction) {
        event.preventDefault()
        stepSlide(direction)
        return
      }
      if (event.key === 'Home') {
        event.preventDefault()
        goToSlide(0)
      }
      if (event.key === 'End') {
        event.preventDefault()
        goToSlide(slideCount - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToSlide, slideCount, stepSlide])

  useEffect(
    () => () => {
      window.clearTimeout(lockTimerRef.current)
    },
    [],
  )

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return
    touchStartYRef.current = event.clientY
  }

  const handlePointerUp = (event) => {
    if (touchStartYRef.current === null) return
    const distance = touchStartYRef.current - event.clientY
    touchStartYRef.current = null
    if (Math.abs(distance) >= SWIPE_STEP_PX) {
      stepSlide(distance > 0 ? 1 : -1)
    }
  }

  const handlePointerCancel = () => {
    touchStartYRef.current = null
  }

  const deckApi = useMemo(
    () => ({ activeIndex, slideCount, goToSlide }),
    [activeIndex, goToSlide, slideCount],
  )

  return (
    <DeckContext.Provider value={deckApi}>
      <div
        className='deck'
        ref={deckRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div
          className='deck__prism'
          style={{
            transform: `translateZ(${-prismRadius}px) rotateX(${activeIndex * faceAngle}deg)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className='deck__face'
              style={{
                transform: `rotateX(${-index * faceAngle}deg) translateZ(${prismRadius}px)`,
              }}
              aria-hidden={index !== activeIndex}
              inert={index !== activeIndex}
            >
              {slide}
            </div>
          ))}
        </div>

        <nav className='deck__dots' aria-label='Slide navigation'>
          {slides.map((_, index) => (
            <button
              key={index}
              type='button'
              className={index === activeIndex ? 'deck__dot deck__dot--active' : 'deck__dot'}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </nav>
      </div>
    </DeckContext.Provider>
  )
}
