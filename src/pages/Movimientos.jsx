import { useMemo, useState } from 'react'
import Icono from '../components/Icono.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`
const fechaCorta = () => `Hoy, ${new Intl.DateTimeFormat('es', { hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date())}`

function Movimientos({ movimientos, alRegistrarMovimiento }) {
  const [filtro, setFiltro] = useState('Todos')
  const [concepto, setConcepto] = useState('')
  const [categoria, setCategoria] = useState('Materiales')
  const [monto, setMonto] = useState('')
  const [error, setError] = useState('')
  const ingresos = movimientos.filter((movimiento) => movimiento.tipo === 'Ingreso').reduce((suma, movimiento) => suma + movimiento.total, 0)
  const egresos = movimientos.filter((movimiento) => movimiento.tipo === 'Egreso').reduce((suma, movimiento) => suma + movimiento.total, 0)
  const visibles = useMemo(() => movimientos.filter((movimiento) => filtro === 'Todos' || movimiento.tipo === filtro), [movimientos, filtro])
  const registrarEgreso = (evento) => {
    evento.preventDefault()
    if (!concepto.trim() || !monto || Number(monto) <= 0) { setError('Completa el concepto y un monto mayor a cero.'); return }
    alRegistrarMovimiento({ id: Date.now(), tipo: 'Egreso', concepto: concepto.trim(), categoria, fecha: fechaCorta(), total: Number(monto) })
    setConcepto('')
    setMonto('')
    setError('')
  }

  return (
    <>
      <section className="tarjetas-inventario tarjetas-movimientos">
        <article className="tarjeta-inv"><span className="inv-icono inv-verde"><Icono nombre="movimientos" /></span><div><span>Ingresos registrados</span><strong>{moneda(ingresos)}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-coral"><Icono nombre="movimientos" /></span><div><span>Egresos registrados</span><strong>{moneda(egresos)}</strong></div></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-violeta"><Icono nombre="check" /></span><div><span>Balance neto</span><strong>{moneda(ingresos - egresos)}</strong></div></article>
      </section>
      <div className="rejilla-movimientos">
        <section className="panel panel-tabla panel-movimientos">
          <div className="encabezado-panel"><div><h3>Movimientos de caja</h3><p>Registro de ingresos y egresos del negocio.</p></div><select className="selector-periodo" value={filtro} onChange={(evento) => setFiltro(evento.target.value)} aria-label="Filtrar movimientos"><option>Todos</option><option>Ingreso</option><option>Egreso</option></select></div>
          <div className="envoltura-tabla"><table className="tabla tabla-movimientos"><thead><tr><th>CONCEPTO</th><th>CATEGORÍA</th><th>FECHA</th><th>TIPO</th><th className="alinear-derecha">MONTO</th></tr></thead><tbody>
            {visibles.map((movimiento) => <tr key={movimiento.id}><td><div className="movimiento-concepto"><span className={`movimiento-icono ${movimiento.tipo === 'Ingreso' ? 'movimiento-ingreso' : 'movimiento-egreso'}`}><Icono nombre={movimiento.tipo === 'Ingreso' ? 'flecha' : 'bajar'} tamano={15} /></span><strong>{movimiento.concepto}</strong></div></td><td>{movimiento.categoria}</td><td className="fecha-movimiento">{movimiento.fecha}</td><td><span className={`tipo-movimiento ${movimiento.tipo === 'Ingreso' ? 'tipo-ingreso' : 'tipo-egreso'}`}>{movimiento.tipo}</span></td><td className={`alinear-derecha monto-movimiento ${movimiento.tipo === 'Ingreso' ? 'monto-positivo' : 'monto-negativo'}`}>{movimiento.tipo === 'Ingreso' ? '+' : '−'}{moneda(movimiento.total)}</td></tr>)}
          </tbody></table>{visibles.length === 0 && <div className="estado-sin-resultados">No hay movimientos para mostrar.</div>}</div>
          <div className="pie-tabla"><span><strong>{visibles.length}</strong> movimientos</span><button type="button" className="enlace-simple"><Icono nombre="imprimir" tamano={15} /> Exportar reporte</button></div>
        </section>
        <section className="panel panel-egreso">
          <div className="encabezado-panel"><div><h3>Registrar egreso</h3><p>Registra gastos y reposición de materiales.</p></div></div>
          <form onSubmit={registrarEgreso} className="formulario-egreso">
            <label className="campo">Concepto<input value={concepto} onChange={(evento) => setConcepto(evento.target.value)} placeholder="Ej. Compra de cartuchos" required /></label>
            <label className="campo">Categoría<select value={categoria} onChange={(evento) => setCategoria(evento.target.value)}><option>Materiales</option><option>Servicios básicos</option><option>Alquiler</option><option>Transporte</option><option>Otros gastos</option></select></label>
            <label className="campo">Monto<input type="number" min="0.01" step="0.01" value={monto} onChange={(evento) => setMonto(evento.target.value)} placeholder="Bs. 0.00" required /></label>
            {error && <p className="mensaje-error" role="alert">{error}</p>}
            <button type="submit" className="boton boton-primario boton-egreso">Registrar egreso <Icono nombre="flecha" tamano={16} /></button>
          </form>
          <div className="nota-egreso"><Icono nombre="check" tamano={17} /><span>Los egresos se reflejarán automáticamente en tus reportes.</span></div>
        </section>
      </div>
    </>
  )
}

export default Movimientos
