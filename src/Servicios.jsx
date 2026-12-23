import { CalendarioIcon, CuidadoIcon, AnillosIcon } from './Icons'

const familia = [
  {
    id: 'cuota-alimentaria',
    titulo: 'Cuota alimentaria',
    descripcion: 'Te oriento para fijar o actualizar la cuota y reclamar pagos pendientes.',
    Icono: CuidadoIcon,
  },
  {
    id: 'visitas',
    titulo: 'Régimen de visitas',
    descripcion: 'Te ayudo a acordar las visitas, las vacaciones y las fechas especiales con tus hijos.',
    Icono: CalendarioIcon,
  },
  {
    id: 'divorcios',
    titulo: 'Divorcios',
    descripcion: 'Te acompaño en el divorcio y en los acuerdos sobre el cuidado de tus hijos y la división de bienes.',
    Icono: AnillosIcon,
  },
]

const otrasAreas = [
  {
    id: 'sucesiones',
    titulo: 'Sucesiones',
    descripcion: 'Cómo iniciar una sucesión y qué documentación reunir.',
  },
  {
    id: 'laboral',
    titulo: 'Derecho laboral',
    descripcion: 'Consultas por despidos, diferencias de sueldo o trabajo sin registrar.',
  },
  {
    id: 'art',
    titulo: 'ART',
    descripcion: 'Reclamos por accidentes de trabajo o enfermedades laborales.',
  },
]

function ListaServicios({ servicios }) {
  return (
    <ul className="lista-servicios" role="list">
      {servicios.map(({ id, titulo, descripcion, Icono }) => (
        <li key={id} data-aparicion>
          {Icono && <Icono />}
          <div>
            <h3>{titulo}</h3>
            <p>{descripcion}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Servicios() {
  return (
    <section className="servicios" id="servicios" aria-label="Servicios">
      <div className="grupo-servicios familia">
        <h2 data-aparicion>Derecho de <span>familia</span></h2>
        <ListaServicios servicios={familia} />
      </div>
      <div className="grupo-servicios otras-areas">
        <h2 data-aparicion>Otras áreas</h2>
        <ListaServicios servicios={otrasAreas} />
      </div>
    </section>
  )
}
