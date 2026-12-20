import { InstagramIcon, WhatsAppIcon } from './Icons'
import Servicios from './Servicios'
import rosario from './assets/rosario.webp'
import './App.css'

const whatsapp = 'https://wa.me/5493413421902'
const instagram = 'https://www.instagram.com/abogadamarinaparedes/?hl=es'

function Encabezado() {
  return (
    <header className="encabezado">
      <div className="marca">
        <img src="/favicon.svg" alt="" width="64" height="60" />
        <div>
          Marina Paredes
          <span>Abogada</span>
        </div>
      </div>
      <nav aria-label="Contacto">
        <a href={instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
          <InstagramIcon />
          <span>Instagram</span>
        </a>
        <a href={whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
      </nav>
    </header>
  )
}

function Portada() {
  return (
    <section className="portada" aria-label="Presentación">
      <div className="presentacion">
        <h1>Asesoramiento<br /> legal para vos<br /> <em>y tu familia.</em></h1>
        <p>
          Cuota alimentaria, régimen de visitas y divorcios.{' '}
          <span>Atención online y presencial en Rosario.</span>
        </p>
        <a className="consulta" href={whatsapp} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          Consultar por WhatsApp
        </a>
      </div>
      <img
        className="paisaje"
        src={rosario}
        alt=""
        width="1254"
        height="1254"
        fetchPriority="high"
      />
    </section>
  )
}

function SobreMarina() {
  return (
    <section className="sobre-marina" id="sobre-marina" aria-labelledby="titulo-marina">
      <h2 id="titulo-marina">Sobre <em>Marina</em></h2>
      <div>
        <p className="saludo"><strong>Soy Marina Paredes, abogada.</strong></p>
        <p>
          Acompaño a personas y trabajadores que necesitan orientación ante una
          situación legal. Mi compromiso es brindar una atención cercana y
          profesional, adaptada a cada caso.
        </p>
        <p>
          Sé que estos momentos pueden generar dudas e incertidumbre. Por eso,
          busco explicarte tus opciones y los pasos a seguir de forma clara,
          para que puedas tomar decisiones con mayor tranquilidad.
        </p>
        <p>Atiendo de forma presencial en Rosario y también online.</p>
      </div>
    </section>
  )
}

function Contacto({ mensaje }) {
  return (
    <section className="contacto" id="contacto" aria-labelledby="titulo-contacto">
      <div>
        <h2 id="titulo-contacto">Contacto</h2>
        <p>{mensaje}</p>
      </div>
      <div className="canales">
        <a className="consulta" href={whatsapp} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          Escribime por WhatsApp
        </a>
        <a className="instagram" href={instagram} target="_blank" rel="noreferrer">
          <InstagramIcon />
          Instagram
        </a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Servicios whatsapp={whatsapp} />
        <SobreMarina />
        <Contacto mensaje="¿Querés coordinar una consulta?" />
      </main>
    </>
  )
}
