import { useEffect, useRef, useState } from 'react'
import { FlechaIcon } from './Icons'
import { consultas } from './datosConsultas'

function TarjetaConsulta({ consulta }) {
  return (
    <li className="tarjeta-consulta">
      <span className="area-consulta">{consulta.area}</span>
      <h3>{consulta.pregunta}</h3>
      <p>{consulta.descripcion}</p>
    </li>
  )
}

export default function Consultas() {
  const pista = useRef(null)
  const [inicio, setInicio] = useState(0)
  const [visibles, setVisibles] = useState(0)
  const ultima = Math.max(0, consultas.length - visibles)

  useEffect(() => {
    const lista = pista.current
    function actualizar() {
      const paso = lista.children[1]?.offsetLeft || lista.clientWidth
      if (!paso) return
      const cantidad = Math.max(1, Math.round(lista.clientWidth / paso))
      const limite = Math.max(0, lista.children.length - cantidad)
      setVisibles(cantidad)
      setInicio(Math.max(0, Math.min(limite, Math.round(lista.scrollLeft / paso))))
    }
    actualizar()
    const observador = window.ResizeObserver && new ResizeObserver(actualizar)
    observador?.observe(lista)
    lista.addEventListener('scroll', actualizar, { passive: true })
    return () => {
      observador?.disconnect()
      lista.removeEventListener('scroll', actualizar)
    }
  }, [])

  function irA(indice) {
    const lista = pista.current
    const destino = Math.max(0, Math.min(indice, ultima))
    lista.scrollTo({ left: lista.children[destino].offsetLeft })
  }

  function alPulsar(evento) {
    const destinos = { ArrowLeft: inicio - 1, ArrowRight: inicio + 1, Home: 0, End: ultima }
    if (evento.altKey || evento.ctrlKey || evento.metaKey || !Object.hasOwn(destinos, evento.key)) return
    evento.preventDefault()
    irA(destinos[evento.key])
  }

  return (
    <section className="consultas" id="consultas" aria-labelledby="titulo-consultas" aria-roledescription="carrusel"
      onKeyDown={alPulsar}>
      <div className="cabecera-consultas" data-aparicion>
        <h2 id="titulo-consultas">¿En qué puedo <span>ayudarte?</span></h2>
        <p>Cada situación es diferente. Estos son algunos ejemplos de consultas en las que puedo orientarte.</p>
      </div>
      {visibles > 0 && ultima > 0 && (
        <div className="controles">
          <button type="button" aria-label="Consulta anterior" aria-controls="lista-consultas"
            aria-disabled={inicio === 0} onClick={() => irA(inicio - 1)}>
            <FlechaIcon />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {inicio + 1}{visibles > 1 && `–${inicio + visibles}`} de {consultas.length}
          </span>
          <button type="button" aria-label="Consulta siguiente" aria-controls="lista-consultas"
            aria-disabled={inicio >= ultima} onClick={() => irA(inicio + 1)}>
            <FlechaIcon />
          </button>
        </div>
      )}
      <ul id="lista-consultas" data-aparicion ref={pista} role="list" tabIndex={0} aria-labelledby="titulo-consultas">
        {consultas.map((consulta) => (
          <TarjetaConsulta key={consulta.id} consulta={consulta} />
        ))}
      </ul>
    </section>
  )
}
