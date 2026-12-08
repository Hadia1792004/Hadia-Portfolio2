import { useSyncExternalStore } from 'react'

const TRANSITION_MS = 350
let transitionTimer

function getTheme() {
  const saved = document.documentElement.dataset.theme
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

// The prerendered HTML can't know the visitor's theme, so it assumes light;
// React switches to the real theme straight after hydrating.
function getServerTheme() {
  return 'light'
}

// The <html data-theme> attribute is the source of truth, so watch it and the device setting.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  })
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', onChange)
  return () => {
    observer.disconnect()
    media.removeEventListener('change', onChange)
  }
}

// Follows the device setting until the visitor picks a theme themselves.
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme)

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement

    // Colours only animate during the switch, so hover effects keep their own timing.
    root.classList.add('theme-transition')
    window.clearTimeout(transitionTimer)
    transitionTimer = window.setTimeout(
      () => root.classList.remove('theme-transition'),
      TRANSITION_MS,
    )
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the choice then lasts until the page reloads.
    }
  }

  return { theme, toggleTheme }
}
