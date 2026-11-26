import Icono from '../components/Icono.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`
const fechaActual = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

function Inicio({ resumen, productos, ventas, servicios, alNavegar }) {
  const alertas = productos.filter((producto) => producto.stock <= producto.stockMinimo)
  const actividad = [
    ...ventas.slice(0, 3).map((venta) => ({ id: `v-${venta.id}`, titulo: venta.numero, detalle: venta.detalle, fecha: venta.fecha, total: venta.total, tipo: 'venta' })),
    ...servicios.slice(0, 2).map((servicio) => ({ id: `s-${servicio.id}`, titulo: servicio.nombre, detalle: servicio.cliente, fecha: servicio.fecha, total: servicio.total, tipo: 'servicio' })),
  ].slice(0, 5)

  return (
    <>
      <section className="bienvenida">
        <div className="bienvenida-texto"><span className="saludo-etiqueta">{fechaActual}</span><h2>Bienvenido</h2><p>Sistema de ventas para librería.</p></div>
        <div className="bienvenida-ilustracion" aria-hidden="true"><span className="ilustracion-sol">✳</span><span className="ilustracion-hoja">✎</span><span className="ilustracion-papel">▤</span><span className="ilustracion-flor">✿</span></div>
        <button type="button" className="boton bienvenida-boton" onClick={() => alNavegar('ventas')}>Nueva venta <Icono nombre="flecha" tamano={16} /></button>
      </section>

      <section className="tarjetas-resumen" aria-label="Resumen del negocio">
        <article className="tarjeta-resumen">
          <div className="resumen-cabecera"><span>Ingresos totales</span><span className="icono-resumen verde"><Icono nombre="movimientos" tamano={18} /></span></div>
          <strong>{moneda(resumen.ingresos)}</strong><div className="resumen-pie"><span className="etiqueta-variacion">↑ 12.8%</span><span>vs. mes anterior</span></div>
          <div className="mini-grafico mini-verde"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="tarjeta-resumen">
          <div className="resumen-cabecera"><span>Ventas realizadas</span><span className="icono-resumen lila"><Icono nombre="ventas" tamano={18} /></span></div>
          <strong>{resumen.ventasHoy + 26}</strong><div className="resumen-pie"><span className="etiqueta-variacion">↑ 8.2%</span><span>este mes</span></div>
          <div className="mini-grafico mini-lila"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="tarjeta-resumen">
          <div className="resumen-cabecera"><span>Productos activos</span><span className="icono-resumen amarillo"><Icono nombre="inventario" tamano={18} /></span></div>
          <strong>{resumen.productosActivos}</strong><div className="resumen-pie"><span className="texto-neutro">En tu catálogo</span></div>
          <div className="mini-grafico mini-amarillo"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
        <article className="tarjeta-resumen">
          <div className="resumen-cabecera"><span>Por reponer</span><span className="icono-resumen coral"><Icono nombre="inventario" tamano={18} /></span></div>
          <strong>{resumen.stockBajo.toString().padStart(2, '0')} <small>productos</small></strong><div className="resumen-pie"><span className="texto-alerta">Revisa tu inventario</span></div>
          <div className="mini-grafico mini-coral"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </article>
      </section>

      <div className="rejilla-inicio">
        <section className="panel panel-actividad">
          <div className="encabezado-panel"><div><h3>Actividad reciente</h3><p>Lo último que ha pasado en tu tienda.</p></div><button type="button" className="enlace-simple" onClick={() => alNavegar('movimientos')}>Ver movimientos <Icono nombre="flecha" tamano={14} /></button></div>
          <div className="lista-actividad">
            {actividad.map((registro) => <div className="fila-actividad" key={registro.id}>
              <span className={`actividad-icono ${registro.tipo}`}><Icono nombre={registro.tipo === 'venta' ? 'ventas' : 'servicios'} tamano={17} /></span>
              <div className="actividad-info"><strong>{registro.titulo}</strong><span>{registro.detalle}</span></div>
              <span className="actividad-fecha">{registro.fecha}</span>
              <strong className="actividad-total">+{moneda(registro.total)}</strong>
            </div>)}
          </div>
        </section>
        <section className="panel panel-alertas">
          <div className="encabezado-panel"><div><h3>Stock por reponer <span className="contador-alertas">{alertas.length}</span></h3><p>Productos que necesitan atención.</p></div><button type="button" className="boton-icono" aria-label="Ver inventario" onClick={() => alNavegar('inventario')}><Icono nombre="flecha" tamano={17} /></button></div>
          {alertas.length > 0 ? <div className="lista-alertas">{alertas.slice(0, 3).map((producto) => <div className="fila-alerta" key={producto.id}>
            <span className="producto-mini-icono">{producto.nombre.charAt(0)}</span>
            <div className="alerta-info"><strong>{producto.nombre}</strong><span>{producto.codigo}</span></div>
            <span className="stock-alerta">{producto.stock} <small>unid.</small></span>
          </div>)}</div> : <div className="estado-vacio">¡Todo en orden! No hay productos por reponer.</div>}
          <button type="button" className="boton boton-linea alerta-boton" onClick={() => alNavegar('inventario')}>Ver inventario completo <Icono nombre="flecha" tamano={15} /></button>
        </section>
      </div>

      <div className="rejilla-inferior">
        <section className="panel panel-ventas">
          <div className="encabezado-panel"><div><h3>Ventas de la semana</h3><p>Un vistazo a tus ventas recientes.</p></div><select className="selector-periodo" aria-label="Periodo de ventas"><option>Esta semana</option><option>Este mes</option></select></div>
          <div className="grafico-ventas">
            <div className="eje-grafico"><span>Bs. 400</span><span>Bs. 300</span><span>Bs. 200</span><span>Bs. 100</span><span>Bs. 0</span></div>
            <div className="barras-grafico">{[
              ['Lun', 42], ['Mar', 67], ['Mié', 51], ['Jue', 85], ['Vie', 61], ['Sáb', 94], ['Dom', 36],
            ].map(([dia, altura], indice) => <div className="columna-grafico" key={dia}><div className="barra-pista"><span className={`barra ${indice === 5 ? 'barra-destacada' : ''}`} style={{ height: `${altura}%` }} /></div><span className="etiqueta-dia">{dia}</span></div>)}</div>
          </div>
        </section>
        <section className="panel panel-servicios">
          <div className="encabezado-panel"><div><h3>Servicios populares</h3><p>Los servicios más solicitados.</p></div><button type="button" className="enlace-simple" onClick={() => alNavegar('servicios')}>Ver todos <Icono nombre="flecha" tamano={14} /></button></div>
          <div className="lista-servicios-populares">
            {[['Impresiones', '142 servicios', 82, 'punto-lila'], ['Fotocopias', '98 servicios', 61, 'punto-amarillo'], ['Elaboración de documentos', '36 servicios', 38, 'punto-verde']].map(([nombre, total, porcentaje, color]) => <div className="servicio-popular" key={nombre}>
              <div className="servicio-popular-cabecera"><span><i className={color} />{nombre}</span><small>{total}</small></div>
              <div className="barra-progreso"><span style={{ width: `${porcentaje}%` }} /></div>
            </div>)}
          </div>
        </section>
      </div>
    </>
  )
}

export default Inicio
