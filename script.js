const organicProjectMarkup = `
  <div class="project-grid">
    <div class="project-copy">
      <p class="project-kicker">Organic Farming Videos</p>
      <p>
        These were a series of 30-second videos I made to play on streaming and TV for a
        non-profit Organic Farming campaign in Vermont. I used a combination of pen-and-paper
        animation with digital work in Photoshop and After Effects.
      </p>
      <p>You can watch one of the videos <a href="assets/walker-farm.mp4" target="_blank" rel="noreferrer">here</a>.</p>
    </div>
    <div class="project-media media-triple">
      <a class="media-card" href="assets/nofa-credits.png" target="_blank" rel="noreferrer" aria-label="Open full-size credits image">
        <img src="assets/nofa-credits.png" alt="Credits for the Organic Farming campaign" />
      </a>
      <a class="media-card" href="assets/nofa-bear.png" target="_blank" rel="noreferrer" aria-label="Open full-size bear illustration">
        <img src="assets/nofa-bear.png" alt="Character illustration from the Organic Farming campaign" />
      </a>
      <a class="media-card" href="assets/nofa-winter.png" target="_blank" rel="noreferrer" aria-label="Open full-size winter illustration">
        <img src="assets/nofa-winter.png" alt="Seasonal illustration from the Organic Farming campaign" />
      </a>
    </div>
  </div>
`

const projectShells = document.querySelectorAll('[data-project="organic-farming"]')
projectShells.forEach((shell) => {
  shell.innerHTML = organicProjectMarkup
})

const year = document.getElementById('year')

if (year) {
  year.textContent = new Date().getFullYear()
}

const viewPanels = Array.from(document.querySelectorAll('[data-view]'))
const viewTriggers = Array.from(document.querySelectorAll('[data-view-target]'))

function setView(target) {
  viewPanels.forEach((panel) => {
    const isActive = panel.dataset.view === target
    panel.hidden = !isActive

    if (!isActive && panel.dataset.view === 'illustration') {
      const reel = panel.querySelector('.animation-reel')
      if (reel) {
        reel.open = false
      }
    }
  })

  viewTriggers.forEach((trigger) => {
    const isActive = trigger.dataset.viewTarget === target
    trigger.setAttribute('aria-current', isActive ? 'page' : 'false')
  })
}

viewTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    const target = trigger.dataset.viewTarget

    if (target === 'home' || target === 'selected-work-home' || target === 'about' || target === 'contact' ||
        viewPanels.some((panel) => panel.dataset.view === target)) {
      const hash = `#${target === 'home' ? 'top' : target}`
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash)
      }
    }

    if (target === 'home') {
      event.preventDefault()
      setView('home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (target === 'selected-work-home') {
      event.preventDefault()
      setView('home')
      const element = document.getElementById(target)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }

    if (viewPanels.some((panel) => panel.dataset.view === target)) {
      event.preventDefault()
      setView(target)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (target === 'about' || target === 'contact') {
      event.preventDefault()
      setView('home')
      const targetId = target
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  })
})

const initialView = window.location.hash.slice(1)
setView(viewPanels.some((panel) => panel.dataset.view === initialView) ? initialView : 'home')

window.addEventListener('hashchange', () => {
  const target = window.location.hash.slice(1)
  const isView = viewPanels.some((panel) => panel.dataset.view === target)
  setView(isView ? target : 'home')

  if (isView || !target || target === 'top') {
    window.scrollTo({ top: 0 })
  } else {
    document.getElementById(target)?.scrollIntoView({ block: 'start' })
  }
})

document.querySelectorAll('.animation-reel').forEach((reel) => {
  reel.addEventListener('toggle', () => {
    if (!reel.open) {
      reel.querySelector('video')?.pause()
    }
  })
})

document.querySelectorAll('.visual-work-toggle').forEach((button) => {
  const artGrid = button.closest('.illustration-card')?.querySelector('.art-grid')

  if (!artGrid) {
    return
  }

  const updateToggle = () => {
    const collapsed = artGrid.classList.contains('is-collapsed')
    button.setAttribute('aria-expanded', String(!collapsed))
    button.textContent = collapsed ? 'View more' : 'Show less'
  }

  button.addEventListener('click', () => {
    artGrid.classList.toggle('is-collapsed')
    updateToggle()
  })

  updateToggle()
})
