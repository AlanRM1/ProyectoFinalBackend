import { useState } from 'react'
import Icono from '../components/Icono.jsx'

const integrantesIniciales = [
  { id: 1, nombre: 'Laura Martínez', correo: 'laura@papelytinta.com', iniciales: 'LM', rol: 'Administradora', estado: 'Activo' },
  { id: 2, nombre: 'Camila Torres', correo: 'camila@papelytinta.com', iniciales: 'CT', rol: 'Vendedora', estado: 'Activo' },
  { id: 3, nombre: 'Diego Ramírez', correo: 'diego@papelytinta.com', iniciales: 'DR', rol: 'Vendedor', estado: 'Activo' },
]

function Usuarios() {
  const [integrantes, setIntegrantes] = useState(integrantesIniciales)
  const [abierto, setAbierto] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [rol, setRol] = useState('Vendedor')
  const [error, setError] = useState('')
  const integrantesVisibles = integrantes.filter((integrante) => (
    `${integrante.nombre} ${integrante.correo} ${integrante.rol}`.toLowerCase().includes(busqueda.toLowerCase())
  ))

  const invitar = (evento) => {
    evento.preventDefault()
    if (!nombre.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { setError('Ingresa un nombre y un correo electrónico válido.'); return }
    if (integrantes.some((integrante) => integrante.correo.toLowerCase() === correo.trim().toLowerCase())) { setError('Ya existe un usuario con ese correo.'); return }
    setIntegrantes((actuales) => [...actuales, { id: Date.now(), nombre: nombre.trim(), correo: correo.trim(), iniciales: nombre.trim().split(/\s+/).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase(), rol, estado: 'Invitación pendiente' }])
    setNombre('')
    setCorreo('')
    setError('')
    setAbierto(false)
  }

  return (
    <>
      <section className="banner-usuarios"><div className="icono-equipo"><Icono nombre="usuarios" tamano={22} /></div><div><strong>Un equipo, un mismo objetivo.</strong><span>Administra quién puede acceder a la información de tu papelería.</span></div><button type="button" className="boton boton-primario" onClick={() => setAbierto((estado) => !estado)}><Icono nombre="mas" tamano={16} /> Invitar usuario</button></section>
      {abierto && <section className="panel formulario-invitacion"><div className="encabezado-panel"><div><h3>Invitar a tu equipo</h3><p>La invitación se enviará cuando conectemos el backend.</p></div><button type="button" className="boton-icono" aria-label="Cerrar formulario" onClick={() => setAbierto(false)}><Icono nombre="cerrar" /></button></div><form className="formulario-equipo" onSubmit={invitar}><label className="campo">Nombre completo<input value={nombre} onChange={(evento) => setNombre(evento.target.value)} placeholder="Ej. Ana Pérez" required /></label><label className="campo">Correo electrónico<input type="email" value={correo} onChange={(evento) => setCorreo(evento.target.value)} placeholder="ana@papelytinta.com" required /></label><label className="campo">Rol<select value={rol} onChange={(evento) => setRol(evento.target.value)}><option>Vendedor</option><option>Encargado de inventario</option><option>Administrador</option></select></label><button className="boton boton-primario" type="submit">Enviar invitación</button></form>{error && <p className="mensaje-error">{error}</p>}</section>}
      <section className="panel panel-tabla panel-equipo">
        <div className="encabezado-panel encabezado-tabla"><div><h3>Integrantes del equipo <span className="contador-alertas">{integrantes.length}</span></h3><p>Personas con acceso al sistema.</p></div><label className="campo-busqueda busqueda-equipo"><Icono nombre="buscar" tamano={17} /><input value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} placeholder="Buscar usuario..." aria-label="Buscar usuario" /></label></div>
        <div className="envoltura-tabla"><table className="tabla tabla-equipo"><thead><tr><th>USUARIO</th><th>ROL</th><th>ESTADO</th><th>ÚLTIMO ACCESO</th><th aria-label="Acciones" /></tr></thead><tbody>{integrantesVisibles.map((integrante, indice) => <tr key={integrante.id}><td><div className="miembro-celda"><span className={`avatar avatar-equipo avatar-equipo-${indice % 4}`}>{integrante.iniciales}</span><div><strong>{integrante.nombre}</strong><span>{integrante.correo}</span></div></div></td><td><span className="rol-etiqueta">{integrante.rol}</span></td><td><span className={`estado-etiqueta ${integrante.estado === 'Activo' ? 'estado-activo' : 'estado-pendiente'}`}><i />{integrante.estado}</span></td><td className="ultimo-acceso">{integrante.estado === 'Activo' ? 'Hoy, 9:24 am' : 'Pendiente'}</td><td><button type="button" className="boton-icono boton-desactivar" aria-label={`Opciones de ${integrante.nombre}`} onClick={() => window.alert(`Próximamente podrás administrar a ${integrante.nombre}.`)}>⋯</button></td></tr>)}</tbody></table>{integrantesVisibles.length === 0 && <div className="estado-sin-resultados">No encontramos integrantes con esa búsqueda.</div>}</div>
        <div className="pie-tabla"><span>Mostrando <strong>{integrantesVisibles.length}</strong> integrantes</span><span className="nota-permisos">Los permisos podrán configurarse desde el backend.</span></div>
      </section>
      <section className="nota-usuarios"><Icono nombre="check" tamano={18} /><div><strong>Acceso seguro, equipo tranquilo.</strong><span>El inicio de sesión, los permisos y el registro de accesos se conectarán al servicio de autenticación.</span></div></section>
    </>
  )
}

export default Usuarios
