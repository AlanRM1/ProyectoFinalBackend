import { useMemo, useState } from 'react'
import Icono from '../components/Icono.jsx'
import ModalProducto from '../components/ModalProducto.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`

function Inventario({ productos, alCambiarProductos }) {
  const [busqueda, setBusqueda] = useState('')
  const [filtro, setFiltro] = useState('Todos')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoEditar, setProductoEditar] = useState(null)
  const [mostrarInactivos, setMostrarInactivos] = useState(false)
  const categorias = ['Todos', ...new Set(productos.map((producto) => producto.categoria))]
  const visibles = useMemo(() => productos.filter((producto) => (
    (mostrarInactivos || producto.activo) &&
    (filtro === 'Todos' || producto.categoria === filtro) &&
    `${producto.nombre} ${producto.codigo}`.toLowerCase().includes(busqueda.toLowerCase())
  )), [productos, mostrarInactivos, filtro, busqueda])

  const guardarProducto = (datos) => {
    if (productoEditar) {
      alCambiarProductos((actuales) => actuales.map((producto) => producto.id === productoEditar.id ? { ...producto, ...datos } : producto))
    } else {
      alCambiarProductos((actuales) => [{ ...datos, id: Date.now(), activo: true }, ...actuales])
    }
    setModalAbierto(false)
    setProductoEditar(null)
  }

  const cambiarEstado = (producto) => {
    const accion = producto.activo ? 'desactivar' : 'reactivar'
    if (!window.confirm(`¿Deseas ${accion} "${producto.nombre}"? ${producto.activo ? 'El registro se conservará en el sistema.' : ''}`)) return
    alCambiarProductos((actuales) => actuales.map((item) => item.id === producto.id ? { ...item, activo: !item.activo } : item))
  }

  return (
    <>
      <section className="tarjetas-inventario">
        <article className="tarjeta-inv"><span className="inv-icono inv-violeta"><Icono nombre="inventario" /></span><div><span>Total de productos</span><strong>{productos.filter((producto) => producto.activo).length}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-verde"><Icono nombre="check" /></span><div><span>En stock</span><strong>{productos.filter((producto) => producto.activo && producto.stock > producto.stockMinimo).length}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-ambar"><Icono nombre="reloj" /></span><div><span>Stock bajo</span><strong>{productos.filter((producto) => producto.activo && producto.stock <= producto.stockMinimo).length}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-azul"><Icono nombre="movimientos" /></span><div><span>Valor del inventario</span><strong>{moneda(productos.filter((producto) => producto.activo).reduce((total, producto) => total + producto.costo * producto.stock, 0))}</strong></div></article>
      </section>

      <section className="panel panel-tabla">
        <div className="encabezado-panel encabezado-tabla"><div><h3>Catálogo de productos</h3><p>Administra los productos de tu papelería.</p></div><button type="button" className="boton boton-primario" onClick={() => { setProductoEditar(null); setModalAbierto(true) }}><Icono nombre="mas" tamano={17} /> Agregar producto</button></div>
        <div className="controles-tabla">
          <label className="campo-busqueda"><Icono nombre="buscar" tamano={17} /><input value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} placeholder="Buscar por nombre o código..." aria-label="Buscar producto" /><kbd>⌘ K</kbd></label>
          <div className="filtros-tabla"><label className="selector-filtro"><span>Categoría</span><select value={filtro} onChange={(evento) => setFiltro(evento.target.value)} aria-label="Filtrar por categoría">{categorias.map((categoria) => <option key={categoria}>{categoria}</option>)}</select></label><button type="button" className={`boton-filtro ${mostrarInactivos ? 'seleccionado' : ''}`} onClick={() => setMostrarInactivos((estado) => !estado)}>{mostrarInactivos ? 'Ocultar inactivos' : 'Mostrar inactivos'}</button></div>
        </div>
        <div className="envoltura-tabla"><table className="tabla">
          <thead><tr><th>PRODUCTO</th><th>CÓDIGO</th><th>CATEGORÍA</th><th>COSTO</th><th>PRECIO</th><th>EXISTENCIAS</th><th>ESTADO</th><th aria-label="Acciones" /></tr></thead>
          <tbody>{visibles.map((producto) => <tr key={producto.id}>
            <td><div className="producto-celda"><span className={`producto-avatar tono-${producto.id % 5}`}>{producto.nombre.substring(0, 1)}</span><strong>{producto.nombre}</strong></div></td>
            <td className="codigo-celda">{producto.codigo}</td><td><span className="categoria-etiqueta">{producto.categoria}</span></td><td>{moneda(producto.costo)}</td><td className="precio-celda">{moneda(producto.precio)}</td>
            <td><span className={`existencia-etiqueta ${producto.stock <= producto.stockMinimo ? 'existencia-baja' : ''}`}><i />{producto.stock} unidades</span></td>
            <td><span className={`estado-etiqueta ${producto.activo ? 'estado-activo' : 'estado-inactivo'}`}><i />{producto.activo ? producto.stock <= producto.stockMinimo ? 'Stock bajo' : 'Activo' : 'Inactivo'}</span></td>
            <td><div className="acciones-fila"><button type="button" className="boton-icono boton-editar" title="Editar producto" aria-label={`Editar ${producto.nombre}`} onClick={() => { setProductoEditar(producto); setModalAbierto(true) }}>✎</button><button type="button" className="boton-icono boton-desactivar" title={producto.activo ? 'Desactivar producto' : 'Reactivar producto'} aria-label={`${producto.activo ? 'Desactivar' : 'Reactivar'} ${producto.nombre}`} onClick={() => cambiarEstado(producto)}>{producto.activo ? '⋯' : '↻'}</button></div></td>
          </tr>)}</tbody>
        </table>{visibles.length === 0 && <div className="estado-sin-resultados">No encontramos productos con esos filtros.</div>}</div>
        <div className="pie-tabla"><span>Mostrando <strong>{visibles.length}</strong> de <strong>{productos.length}</strong> productos</span><div className="paginacion"><button type="button" disabled aria-label="Página anterior">‹</button><button type="button" className="pagina-activa">1</button><button type="button" disabled aria-label="Página siguiente">›</button></div></div>
      </section>
      {modalAbierto && <ModalProducto producto={productoEditar} alCerrar={() => { setModalAbierto(false); setProductoEditar(null) }} alGuardar={guardarProducto} />}
    </>
  )
}

export default Inventario
