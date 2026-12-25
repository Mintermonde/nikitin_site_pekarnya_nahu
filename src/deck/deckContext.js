import { createContext, useContext } from 'react'

export const DeckContext = createContext({
  activeIndex: 0,
  slideCount: 0,
  goToSlide: () => {},
})

export function useDeck() {
  return useContext(DeckContext)
}
