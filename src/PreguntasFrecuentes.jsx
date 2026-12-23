import { preguntas } from './datosPreguntas'

export default function PreguntasFrecuentes() {
  return (
    <section className="preguntas" id="preguntas-frecuentes" aria-labelledby="titulo-preguntas">
      <h2 id="titulo-preguntas" data-aparicion>Preguntas <span>frecuentes</span></h2>
      <div>
        {preguntas.map(({ id, pregunta, respuesta }) => (
          <details key={id} data-aparicion name="preguntas-frecuentes">
            <summary>
              {pregunta}
              <span className="signo" aria-hidden="true" />
            </summary>
            <div className="respuesta">
              <p>{respuesta}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
