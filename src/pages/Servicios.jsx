import { useState } from 'react'
import Icono from '../components/Icono.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`
const fechaCorta = () => `Hoy, ${new Intl.DateTimeFormat('es', { hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date())}`

function Servicios({ servicios, alRegistrarServicio }) {
  const [nombre, setNombre] = useState('Impresión a color')
  const [cliente, setCliente] = useState('')
  const [cantidad, setCantidad] = useState('1 página')
  const [total, setTotal] = useState('')
  const [error, setError] = useState('')
  const ganancias = servicios.reduce((suma, servicio) => suma + servicio.total, 0)
  const registrar = (evento) => {
    evento.preventDefault()
    if (!total || Number(total) <= 0) { setError('Ingresa un precio mayor a cero.'); return }
    alRegistrarServicio({ id: Date.now(), nombre, cliente: cliente.trim() || 'Cliente general', cantidad, fecha: fechaCorta(), total: Number(total) })
    setCliente('')
    setTotal('')
    setError('')
  }

  return (
    <>
      <section className="tarjetas-inventario tarjetas-servicios">
        <article className="tarjeta-inv"><span className="inv-icono inv-violeta"><Icono nombre="servicios" /></span><div><span>Servicios registrados</span><strong>{servicios.length}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-verde"><Icono nombre="movimientos" /></span><div><span>Ingresos por servicios</span><strong>{moneda(ganancias)}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-ambar"><Icono nombre="reloj" /></span><div><span>Servicio más solicitado</span><strong className="servicio-destacado">Impresiones</strong></div></article>
      </section>
      <div className="rejilla-servicios">
        <section className="panel panel-servicio-forma">
          <div className="encabezado-panel"><div><h3>Registrar servicio</h3><p>Agrega un nuevo trabajo o encargo.</p></div></div>
          <form onSubmit={registrar} className="formulario-servicio">
            <label className="campo">Tipo de servicio<select value={nombre} onChange={(evento) => setNombre(evento.target.value)}><option>Impresión a color</option><option>Impresión blanco y negro</option><option>Fotocopias</option><option>Ampliación de documento</option><option>Elaboración de documentos</option><option>Elaboración de diapositivas</option><option>Otro servicio</option></select></label>
            <label className="campo">Nombre del cliente <span className="opcional">(opcional)</span><input value={cliente} onChange={(evento) => setCliente(evento.target.value)} placeholder="Ej. Andrea Rojas" /></label>
            <div className="campos-servicio-dos"><label className="campo">Cantidad / detalle<input value={cantidad} onChange={(evento) => setCantidad(evento.target.value)} placeholder="Ej. 10 páginas" required /></label><label className="campo">Precio del servicio<input type="number" min="0.01" step="0.01" value={total} onChange={(evento) => setTotal(evento.target.value)} placeholder="Bs. 0.00" required /></label></div>
            {error && <p className="mensaje-error" role="alert">{error}</p>}
            <button type="submit" className="boton boton-primario boton-registro-servicio"><Icono nombre="mas" tamano={16} /> Registrar servicio</button>
          </form>
        </section>
        <section className="panel panel-tabla panel-historial-servicios">
          <div className="encabezado-panel"><div><h3>Servicios recientes</h3><p>Actividad de servicios y trabajos.</p></div><button type="button" className="boton-icono" aria-label="Filtrar servicios"><Icono nombre="buscar" tamano={18} /></button></div>
          <div className="lista-servicios">{servicios.map((servicio) => <article className="fila-servicio" key={servicio.id}>
            <span className="servicio-avatar"><Icono nombre="imprimir" tamano={18} /></span>
            <div className="servicio-info"><strong>{servicio.nombre}</strong><span>{servicio.cliente} · {servicio.cantidad}</span><small>{servicio.fecha}</small></div>
            <strong className="servicio-precio">{moneda(servicio.total)}</strong>
          </article>)}</div>
        </section>
      </div>
    </>
  )
}

export default Servicios
