import Icono from './Icono.jsx'

const fechaActual = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

function Cabecera({ titulo, descripcion }) {
  return (
    <header className="cabecera">
      <div className="cabecera-movil-marca"><strong>LibreriaTotal<small>Gestión de librería</small></strong></div>
      <div className="titular-pagina">
        <div className="ruta-pagina">LibreriaTotal <Icono nombre="flecha" tamano={13} /> <span>{titulo}</span></div>
        <h1>{titulo}</h1>
        <p>{descripcion}</p>
      </div>
      <div className="acciones-cabecera">
        <div className="fecha-hoy"><Icono nombre="reloj" tamano={16} /><span>{fechaActual}</span></div>
        <button className="boton-icono notificaciones" type="button" aria-label="Notificaciones">
          <Icono nombre="campana" tamano={19} /><span className="punto-notificacion" />
        </button>
        <div className="avatar avatar-morado avatar-cabecera">AR</div>
      </div>
    </header>
  )
}

export default Cabecera
