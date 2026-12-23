import useApariciones from './useApariciones'
import { FlechaIcon, InstagramIcon, WhatsAppIcon } from './Icons'
import Encabezado, { Marca } from './Encabezado'
import PreguntasFrecuentes from './PreguntasFrecuentes'
import Consultas from './Consultas'
import Servicios from './Servicios'
import portadaChica from './assets/asesoramiento-juridico-960.webp'
import portadaMedia from './assets/asesoramiento-juridico-1440.webp'
import portadaAlta from './assets/asesoramiento-juridico-1600.webp'
import portadaGrande from './assets/asesoramiento-juridico-1983.webp'
import marina from './assets/marina-1080.webp'
import marinaMedia from './assets/marina-864.webp'
import marinaChica from './assets/marina-540.webp'

// La portada ocupa todo el ancho. Con object-fit: cover también cuenta la altura × 2,5.
const heroImage = {
  src: portadaMedia,
  srcSet: `${portadaChica} 960w, ${portadaMedia} 1440w, ${portadaAlta} 1600w, ${portadaGrande} 1983w`,
  sizes: '(max-width: 47rem) clamp(42.5rem, 200vw, 57.5rem), max(69rem, 100vw, min(112.5vw, 112.5rem))',
  width: 1983,
  height: 793,
}

const whatsapp = 'https://wa.me/5493413421902'
const instagram = 'https://www.instagram.com/abogadamarinaparedes/?hl=es'
const matricula = 'Matrícula profesional · LI 187'
const anio = new Date().getFullYear()

function Consulta({ children }) {
  return (
    <a className="consulta" href={whatsapp} target="_blank" rel="noreferrer">
      <WhatsAppIcon />
      {children}
    </a>
  )
}

function Portada() {
  return (
    <section className="portada" aria-label="Presentación">
      <img className="foto-portada" {...heroImage} alt="" loading="eager" fetchPriority="high" />
      <div className="presentacion">
        <h1>Asesoramiento<br /> legal para vos<br /> <span>y tu familia.</span></h1>
        <p>
          Cuota alimentaria, régimen de visitas y divorcios.{' '}
          <span>Atención online y presencial en Rosario.</span>
        </p>
        <Consulta>Consultar por WhatsApp</Consulta>
      </div>
    </section>
  )
}

function SobreMarina() {
  return (
    <section className="sobre-marina" id="sobre-marina" aria-labelledby="titulo-marina">
      <div className="retrato" data-aparicion>
        <div className="encuadre">
          <img
            src={marina}
            srcSet={`${marinaChica} 540w, ${marinaMedia} 864w, ${marina} 1080w`}
            sizes="(max-width: 48rem) min(98.4vw, 27.06rem), min(41.65vw, 32.13rem)"
            width="1080"
            height="1440"
            alt="Retrato de Marina Paredes, abogada en Rosario"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>
      <div className="biografia" data-aparicion>
        <h2 id="titulo-marina">Sobre <span>Marina</span></h2>
        <p className="saludo">Soy Marina Paredes, abogada.</p>
        <p className="matricula">{matricula}</p>
        <p>
          Te acompaño con una atención cercana y profesional. Te explico con
          claridad qué opciones tenés y cómo seguir, para que puedas decidir con tranquilidad.
        </p>
        <p>Atiendo de forma presencial en Rosario y también online.</p>
      </div>
    </section>
  )
}

function Contacto({ mensaje }) {
  return (
    <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
      <div data-aparicion>
        <h2 id="titulo-contacto">Contacto</h2>
        <p>{mensaje}</p>
      </div>
      <div data-aparicion>
        <Consulta>Escribime por WhatsApp</Consulta>
      </div>
    </section>
  )
}

function Pie() {
  return (
    <footer className="pie">
      <div className="pie-contenido">
        <Marca />
        <p>
          <span className="matricula">{matricula}</span><br />
          Rosario, Santa Fe, Argentina<br />
          © {anio} Marina Paredes
        </p>
        <div className="enlaces-pie">
          <a href={instagram} target="_blank" rel="noreferrer">
            <InstagramIcon />
            Instagram
          </a>
          <a href="#inicio">
            Volver al inicio
            <FlechaIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useApariciones()
  return (
    <>
      <a href="#contenido" className="salto">Saltar al contenido</a>
      <Encabezado />
      <main id="contenido">
        <Portada />
        <Servicios />
        <SobreMarina />
        <Consultas />
        <PreguntasFrecuentes />
        <Contacto mensaje="¿Querés coordinar una consulta?" />
      </main>
      <Pie />
    </>
  )
}
