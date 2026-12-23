import { useEffect, useRef } from 'react'

export function Marca() {
  return (
    <div className="marca">
      <svg aria-hidden="true" width="64" height="60" viewBox="0 0 64 60">
        <use href="/favicon.svg#mp" />
      </svg>
      <div>Marina Paredes<span>Abogada</span></div>
    </div>
  )
}

function Enlaces() {
  return (
    <>
      <a href="#servicios">Servicios</a>
      <a href="#sobre-marina">Sobre Marina</a>
      <a href="#preguntas-frecuentes">Preguntas frecuentes</a>
      <a href="#contacto">Contacto</a>
    </>
  )
}

export default function Encabezado() {
  const menu = useRef(null)

  useEffect(() => {
    const panel = menu.current
    const escritorio = matchMedia('(min-width: 64rem)')
    function cerrar() {
      panel.open = false
    }
    function cerrarFuera(evento) {
      if (panel.open && !panel.contains(evento.target)) cerrar()
    }
    function alPulsar(evento) {
      if (evento.key === 'Escape' && panel.open) {
        cerrar()
        panel.querySelector('summary').focus()
      }
    }
    document.addEventListener('keydown', alPulsar)
    document.addEventListener('pointerdown', cerrarFuera)
    document.addEventListener('focusin', cerrarFuera)
    escritorio.addEventListener('change', cerrar)
    return () => {
      document.removeEventListener('keydown', alPulsar)
      document.removeEventListener('pointerdown', cerrarFuera)
      document.removeEventListener('focusin', cerrarFuera)
      escritorio.removeEventListener('change', cerrar)
    }
  }, [])

  return (
    <header className="encabezado" id="inicio">
      <Marca />
      <nav aria-label="Principal">
        <div className="enlaces-escritorio"><Enlaces /></div>
        <details className="menu" ref={menu}>
          <summary aria-controls="enlaces-movil">
            <span className="abrir">Abrir menú</span>
            <span className="cerrar">Cerrar menú</span>
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path className="abrir" d="M3 5h18M3 12h18M3 19h18" />
              <path className="cerrar" d="M5 5l14 14M5 19L19 5" />
            </svg>
          </summary>
          <div id="enlaces-movil" onClick={(evento) => {
            if (evento.target.closest('a')) menu.current.open = false
          }}>
            <Enlaces />
          </div>
        </details>
      </nav>
    </header>
  )
}
