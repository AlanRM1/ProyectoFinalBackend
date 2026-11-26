import { useMemo, useState } from 'react'
import Icono from '../components/Icono.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`
const fechaCorta = () => `Hoy, ${new Intl.DateTimeFormat('es', { hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date())}`

function Ventas({ productos, ventas, alRegistrarVenta }) {
  const [cliente, setCliente] = useState('')
  const [metodoPago, setMetodoPago] = useState('Efectivo')
  const [productoId, setProductoId] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [carrito, setCarrito] = useState([])
  const [error, setError] = useState('')
  const total = useMemo(() => carrito.reduce((suma, linea) => suma + linea.precio * linea.cantidad, 0), [carrito])

  const agregarAlCarrito = (evento) => {
    evento.preventDefault()
    const producto = productos.find((item) => item.id === Number(productoId))
    if (!producto || cantidad < 1) return
    const cantidadActual = carrito.find((item) => item.productoId === producto.id)?.cantidad || 0
    if (cantidadActual + Number(cantidad) > producto.stock) {
      setError(`Solo quedan ${producto.stock} unidades de ${producto.nombre}.`)
      return
    }
    setCarrito((actual) => {
      const existe = actual.some((item) => item.productoId === producto.id)
      return existe
        ? actual.map((item) => item.productoId === producto.id ? { ...item, cantidad: item.cantidad + Number(cantidad) } : item)
        : [...actual, { productoId: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: Number(cantidad) }]
    })
    setProductoId('')
    setCantidad(1)
    setError('')
  }

  const confirmarVenta = () => {
    if (carrito.length === 0) { setError('Agrega al menos un producto antes de registrar la venta.'); return }
    const siguienteNumero = String(ventas.length + 285).padStart(4, '0')
    alRegistrarVenta({
      id: Date.now(),
      numero: `#V-${siguienteNumero}`,
      cliente: cliente.trim() || 'Cliente general',
      fecha: fechaCorta(),
      metodoPago,
      total,
      detalle: carrito.map((item) => item.nombre).join(', '),
    }, carrito)
    setCarrito([])
    setCliente('')
    setError('')
  }

  return (
    <div className="rejilla-ventas">
      <section className="panel panel-venta-forma">
        <div className="encabezado-panel"><div><h3>Nueva venta</h3><p>Agrega productos para comenzar.</p></div><span className="venta-paso">01 / VENTA</span></div>
        <label className="campo campo-cliente">Nombre del cliente <span className="opcional">(opcional)</span><input value={cliente} onChange={(evento) => setCliente(evento.target.value)} placeholder="Ej. María González" /></label>
        <form className="agregar-producto-forma" onSubmit={agregarAlCarrito}>
          <label className="campo">Producto<select value={productoId} onChange={(evento) => setProductoId(evento.target.value)} required><option value="">Selecciona un producto</option>{productos.map((producto) => <option value={producto.id} key={producto.id}>{producto.nombre} · {moneda(producto.precio)} · {producto.stock} disponibles</option>)}</select></label>
          <div className="cantidad-agregar"><label className="campo">Cant.<input type="number" min="1" value={cantidad} onChange={(evento) => setCantidad(Number(evento.target.value))} /></label><button className="boton boton-linea boton-agregar-linea" type="submit"><Icono nombre="mas" tamano={16} /> Agregar</button></div>
        </form>
        <div className="carrito">
          <div className="carrito-cabecera"><span>PRODUCTO</span><span>CANT.</span><span>TOTAL</span></div>
          {carrito.length === 0 ? <div className="carrito-vacio"><span className="carrito-ilustracion">▤</span><strong>Tu venta está vacía</strong><span>Agrega productos para verlos aquí.</span></div> : carrito.map((linea) => <div className="linea-carrito" key={linea.productoId}><div className="linea-producto"><span className="producto-mini-icono">{linea.nombre.charAt(0)}</span><div><strong>{linea.nombre}</strong><span>{moneda(linea.precio)} c/u</span></div></div><span className="linea-cantidad">{linea.cantidad}</span><div className="linea-total"><strong>{moneda(linea.precio * linea.cantidad)}</strong><button type="button" className="quitar-linea" aria-label={`Quitar ${linea.nombre}`} onClick={() => setCarrito((actual) => actual.filter((item) => item.productoId !== linea.productoId))}>×</button></div></div>)}
        </div>
        <div className="resumen-venta"><div><span>Subtotal</span><strong>{moneda(total)}</strong></div><div><span>Impuestos</span><span className="impuestos-texto">Incluidos</span></div><div className="total-venta"><span>Total a pagar</span><strong>{moneda(total)}</strong></div></div>
        <label className="campo metodo-pago">Método de pago<select value={metodoPago} onChange={(evento) => setMetodoPago(evento.target.value)}><option>Efectivo</option><option>Tarjeta</option><option>Transferencia</option></select></label>
        {error && <p className="mensaje-error mensaje-venta" role="alert">{error}</p>}
        <button type="button" className="boton boton-primario boton-confirmar-venta" onClick={confirmarVenta}>Registrar venta <Icono nombre="flecha" tamano={17} /></button>
      </section>

      <section className="panel panel-historial">
        <div className="encabezado-panel"><div><h3>Ventas recientes</h3><p>Las últimas ventas de tu tienda.</p></div><button type="button" className="boton-icono" aria-label="Buscar ventas"><Icono nombre="buscar" tamano={18} /></button></div>
        <div className="lista-ventas">{ventas.slice(0, 7).map((venta) => <article className="fila-venta-reciente" key={venta.id}>
          <span className="venta-icono"><Icono nombre="ventas" tamano={17} /></span>
          <div className="venta-reciente-info"><strong>{venta.numero} <span>·</span> {venta.cliente}</strong><span>{venta.fecha} <i /> {venta.metodoPago}</span></div>
          <strong className="venta-reciente-total">{moneda(venta.total)}</strong>
        </article>)}</div>
        <button type="button" className="enlace-simple enlace-ventas">Ver historial completo <Icono nombre="flecha" tamano={14} /></button>
        <div className="consejo-venta"><span>✦</span><div><strong>Un consejo para ti</strong><p>Ofrecer productos complementarios puede aumentar el valor de cada venta.</p></div></div>
      </section>
    </div>
  )
}

export default Ventas
