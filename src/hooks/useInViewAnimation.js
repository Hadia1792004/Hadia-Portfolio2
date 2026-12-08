import {
  useAnimationControls,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { useEffect, useRef } from 'react'

// How far into the screen an element must come before it animates in.
const VISIBLE_FRACTION = 0.9

// Props that animate an element once as it scrolls into view.
// Elements render visible, so the prerendered HTML reads fine without JavaScript.
// After hydration, anything still below the fold is hidden off screen until it scrolls in.
// Visitors who prefer reduced motion see the content straight away.
export function useInViewAnimation() {
  const ref = useRef(null)
  const controls = useAnimationControls()
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const isHidden = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion) return
    const { top } = ref.current.getBoundingClientRect()
    if (top > window.innerHeight * VISIBLE_FRACTION) {
      // controls.set() wouldn't repaint values that don't exist yet, so jump there instead.
      controls.start('hidden', { duration: 0 })
      isHidden.current = true
    }
  }, [controls, prefersReducedMotion])

  useEffect(() => {
    if (isInView && isHidden.current) controls.start('visible')
  }, [controls, isInView])

  return { ref, initial: false, animate: controls }
}
