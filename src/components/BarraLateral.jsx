import Icono from './Icono.jsx'

const grupos = [
  { titulo: 'MENÚ PRINCIPAL', opciones: [
    { id: 'inicio', texto: 'Inicio', icono: 'inicio' },
    { id: 'inventario', texto: 'Inventario', icono: 'inventario', insignia: true },
    { id: 'ventas', texto: 'Ventas', icono: 'ventas' },
    { id: 'servicios', texto: 'Servicios', icono: 'servicios' },
  ] },
  { titulo: 'ADMINISTRACIÓN', opciones: [
    { id: 'movimientos', texto: 'Ingresos y egresos', icono: 'movimientos' },
    { id: 'reportes', texto: 'Reportes', icono: 'reportes' },
    { id: 'usuarios', texto: 'Usuarios', icono: 'usuarios' },
  ] },
]

function BarraLateral({ seccionActiva, alNavegar, alertasStock }) {
  return (
    <aside className="barra-lateral">
      <a className="marca" href="#inicio" onClick={(evento) => { evento.preventDefault(); alNavegar('inicio') }}>
        <span className="marca-texto">LibreriaTotal<small>GESTIÓN DE LIBRERÍA</small></span>
      </a>
      <nav className="navegacion" aria-label="Navegación principal">
        {grupos.map((grupo) => (
          <div className="grupo-navegacion" key={grupo.titulo}>
            <p className="titulo-grupo">{grupo.titulo}</p>
            {grupo.opciones.map((opcion) => (
              <button
                type="button"
                key={opcion.id}
                className={`enlace-navegacion ${seccionActiva === opcion.id ? 'activo' : ''}`}
                onClick={() => alNavegar(opcion.id)}
              >
                <Icono nombre={opcion.icono} tamano={19} />
                <span>{opcion.texto}</span>
                {opcion.insignia && alertasStock > 0 && <span className="insignia-menu">{alertasStock}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="perfil-lateral">
        <div className="avatar avatar-morado">AR</div>
        <div className="perfil-datos"><strong>Alan Rodriguez Mendez</strong><span>Administrador</span></div>
        <button className="boton-icono boton-perfil" type="button" aria-label="Opciones de perfil"><Icono nombre="bajar" tamano={16} /></button>
      </div>
    </aside>
  )
}

export default BarraLateral
