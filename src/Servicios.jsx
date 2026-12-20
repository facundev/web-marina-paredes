import { WhatsAppIcon } from './Icons'
import './Servicios.css'

const familia = [
  {
    id: 'cuota-alimentaria',
    titulo: 'Cuota alimentaria',
    descripcion: 'Te oriento para acordar una cuota, actualizar el monto o reclamar pagos pendientes.',
  },
  {
    id: 'visitas',
    titulo: 'Régimen de visitas',
    descripcion: 'Te ayudo a acordar cómo organizar las visitas, las vacaciones y las fechas especiales con tus hijos.',
  },
  {
    id: 'divorcios',
    titulo: 'Divorcios',
    descripcion: 'Te acompaño en el trámite de divorcio y en los acuerdos sobre el cuidado de tus hijos y la división de bienes.',
  },
]

const otrasAreas = [
  {
    id: 'sucesiones',
    titulo: 'Sucesiones',
    descripcion: 'Te explico cómo iniciar una sucesión y qué documentación reunir.',
  },
  {
    id: 'laboral',
    titulo: 'Derecho laboral',
    descripcion: 'Podés consultar por despidos, diferencias de sueldo o trabajo sin registrar.',
  },
  {
    id: 'art',
    titulo: 'ART',
    descripcion: 'Te oriento sobre reclamos ante la ART por accidentes de trabajo o enfermedades laborales.',
  },
]

function ListaServicios({ servicios }) {
  return (
    <ul className="lista-servicios" role="list">
      {servicios.map((servicio) => (
        <li key={servicio.id}>
          <h3>{servicio.titulo}</h3>
          <p>{servicio.descripcion}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Servicios({ whatsapp }) {
  return (
    <section className="servicios" id="servicios" aria-label="Servicios">
      <div className="grupo-servicios familia">
        <h2>Derecho de <em>familia</em></h2>
        <ListaServicios servicios={familia} />
        <a href={whatsapp} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          Consultar por WhatsApp
        </a>
      </div>
      <div className="grupo-servicios otras-areas">
        <h2>Otras áreas</h2>
        <ListaServicios servicios={otrasAreas} />
      </div>
    </section>
  )
}
