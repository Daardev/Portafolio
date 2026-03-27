import { initSwingingLamp } from './scenes/flashlightScene'

initSwingingLamp()

const initProjectCardLinks = () => {
  const linkedCards = document.querySelectorAll('.projects-card[data-href]')

  linkedCards.forEach((card) => {
    const openCardLink = () => {
      const href = card.getAttribute('data-href')
      if (!href) return
      window.open(href, '_blank', 'noopener,noreferrer')
    }

    card.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a, button')) return
      openCardLink()
    })

    card.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      openCardLink()
    })
  })
}

initProjectCardLinks()
