import { useEffect } from 'react'

/**
 * Adds an `in-view` class to elements with `[data-reveal]` as they enter the
 * viewport, enabling calm fade-up scroll animations via CSS. A MutationObserver
 * also picks up elements mounted later (filtered lists, modals, etc.).
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in-view'))
      return
    }

    // Reveals everything whose top has crossed `window.innerHeight + margin`.
    const revealNear = (margin) => {
      document.querySelectorAll('[data-reveal]:not(.in-view)').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight + margin) {
          el.classList.add('in-view')
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const observe = (el) => {
      if (!el.classList.contains('in-view')) observer.observe(el)
    }
    const scan = (root = document) => root.querySelectorAll('[data-reveal]').forEach(observe)

    scan()

    // Pick up elements added after mount (e.g. filter results) and reveal any
    // that are already on screen so they never stay hidden.
    const mutations = new MutationObserver((records) => {
      let added = false
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          added = true
          if (node.matches?.('[data-reveal]')) observe(node)
          scan(node)
        })
      })
      if (added) revealNear(-60)
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    // Safety net: never leave content hidden if observation is delayed
    // (e.g. background tabs, reduced-motion, or observer throttling).
    const fallback = window.setTimeout(() => revealNear(200), 900)

    // Belt-and-braces: also reveal on scroll in case observer callbacks throttle.
    const onScroll = () => revealNear(-60)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.clearTimeout(fallback)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])
}
