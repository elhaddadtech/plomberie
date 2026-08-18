import type { Directive, DirectiveBinding } from 'vue'

type RevealElement = HTMLElement & {
  __revealObserver?: IntersectionObserver
  __revealDone?: boolean
}

function shouldReduceMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function revealEl(el: RevealElement) {
  if (el.__revealDone) return
  el.classList.add('is-visible')
  el.__revealDone = true
  el.__revealObserver?.disconnect()
}

export const vReveal: Directive<RevealElement, number | string | undefined> = {
  mounted(el: RevealElement, binding: DirectiveBinding<number | string | undefined>) {
    if (shouldReduceMotion()) {
      revealEl(el)
      return
    }
    el.classList.add('reveal')
    if (binding.value !== undefined && binding.value !== '') {
      el.style.setProperty('--reveal-delay', `${Number(binding.value) * 80}ms`)
    }
    if (typeof IntersectionObserver === 'undefined') {
      revealEl(el)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealEl(entry.target as RevealElement)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    el.__revealObserver = observer
    observer.observe(el)
  },
  unmounted(el: RevealElement) {
    el.__revealObserver?.disconnect()
  },
}