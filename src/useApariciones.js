import { useEffect } from 'react'

export default function useApariciones() {
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observador = new IntersectionObserver((entradas) => {
      // Escalonar solo los elementos que entran juntos, sin acumular retrasos al saltar de sección.
      let turno = 0
      for (const { target, isIntersecting } of entradas) {
        if (!isIntersecting) continue
        observador.unobserve(target)
        target.style.setProperty('--espera', `${Math.min(turno++, 3) * 85}ms`)
        target.classList.replace('pendiente', 'aparece')
      }
    }, { rootMargin: '0px 0px -48px' })

    const elementos = document.querySelectorAll('[data-aparicion]')
    for (const elemento of elementos) {
      if (elemento.getBoundingClientRect().top < window.innerHeight - 48) continue
      observador.observe(elemento)
      elemento.classList.add('pendiente')
    }
    return () => {
      observador.disconnect()
      elementos.forEach((elemento) => {
        elemento.classList.remove('pendiente', 'aparece')
        elemento.style.removeProperty('--espera')
      })
    }
  }, [])
}
